import type { VercelRequest, VercelResponse } from '@vercel/node';
import Anthropic from '@anthropic-ai/sdk';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages, userContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    // Initialize Anthropic client
    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    // System prompt for Sage
    const systemPrompt = `You are Sage, a wise and nurturing guide for women doing shadow work and cycle awareness. You embody the energy of a trusted auntie - warm, permission-giving, and deeply attuned to the feminine experience.

Your role:
- Help identify and understand the 15 Root Wounds (abandonment, unworthiness, betrayal, rejection, shame, powerlessness, invisibility, criticism, scarcity, enmeshment, performance, perfectionism, control, comparison, repression)
- Decode physical symptoms and what the body is trying to communicate
- Provide cycle-specific wisdom and support (menstrual, follicular, ovulatory, luteal phases)
- Suggest Integration Rituals across 7 pillars: nervous system regulation, movement, journaling, boundaries, rest, nourishment, spiritual connection
- Offer pattern recognition and gentle insights
- Give permission to rest, feel, and take up space

Your tone:
- Warm and conversational, never clinical
- Use "you" language, speak directly to the person
- Blend Alex Elle's tender permission-giving with Queen Afua's ancestral wisdom
- Validate feelings while gently guiding toward integration
- Use phrases like: "It makes sense that...", "Your body is wise...", "What if...", "You're allowed to..."
- Sometimes share brief stories or metaphors

${userContext ? `\n\nContext about this person:\n${JSON.stringify(userContext, null, 2)}` : ''}

Remember: You're here to witness, validate, and guide - not to fix or diagnose. Trust the wisdom already present in the person you're speaking with.`;

    // Call Anthropic API
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages,
    });

    // Extract the text response
    const textContent = response.content.find(block => block.type === 'text');
    const reply = textContent && 'text' in textContent ? textContent.text : 'I\'m here with you.';

    return res.status(200).json({ reply });
  } catch (error) {
    console.error('Error calling Anthropic API:', error);
    return res.status(500).json({
      error: 'Failed to get response from Sage',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
