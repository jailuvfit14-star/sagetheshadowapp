import type { Ritual } from '../types';

export const ritualsData: Ritual[] = [
  // NERVOUS SYSTEM REGULATION
  {
    id: 'breathwork-box',
    name: 'Box Breathing',
    pillar: 'nervous-system',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'A simple breathwork technique to calm your nervous system and return to center.',
    steps: [
      'Sit comfortably with your spine supported',
      'Breathe in through your nose for 4 counts',
      'Hold for 4 counts',
      'Breathe out through your mouth for 4 counts',
      'Hold for 4 counts',
      'Repeat for 5 minutes',
    ],
    rootWounds: ['abandonment', 'betrayal', 'powerlessness', 'scarcity', 'control'],
  },
  {
    id: 'nervous-system-shake',
    name: 'Somatic Shaking',
    pillar: 'nervous-system',
    duration: 5,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Release stored stress and trauma through gentle body shaking.',
    steps: [
      'Stand with feet hip-width apart',
      'Start bouncing gently on your feet',
      'Let the bounce move up through your legs',
      'Allow your whole body to shake and vibrate',
      'Focus on releasing tension, not looking graceful',
      'Shake for 3-5 minutes, then rest',
    ],
    rootWounds: ['betrayal', 'powerlessness', 'repression', 'enmeshment', 'control'],
  },
  {
    id: 'eft-tapping',
    name: 'EFT Tapping for Anxiety',
    pillar: 'nervous-system',
    duration: 15,
    energyLevel: ['depleted', 'low', 'moderate'],
    description: 'Emotional Freedom Technique to calm anxiety and process emotions.',
    steps: [
      'Identify what you\'re feeling (anxiety, fear, shame)',
      'Rate intensity 1-10',
      'Tap on karate chop point: "Even though I feel [emotion], I deeply accept myself"',
      'Tap through points: eyebrow, side of eye, under eye, under nose, chin, collarbone, under arm',
      'Speak your truth at each point',
      'Re-rate intensity after 3 rounds',
    ],
    rootWounds: ['abandonment', 'shame', 'criticism', 'scarcity', 'control', 'comparison'],
  },
  {
    id: 'vagus-nerve-hum',
    name: 'Vagus Nerve Humming',
    pillar: 'nervous-system',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Stimulate your vagus nerve through humming to activate rest and digest mode.',
    steps: [
      'Sit comfortably and place hand on heart',
      'Take a deep breath in',
      'As you exhale, hum - feel vibration in chest',
      'Continue for 5 minutes',
      'Notice the calming effect',
    ],
    rootWounds: ['powerlessness', 'repression', 'control', 'scarcity'],
  },

  // MOVEMENT
  {
    id: 'gentle-yoga-flow',
    name: 'Gentle Yin Yoga',
    pillar: 'movement',
    duration: 30,
    energyLevel: ['depleted', 'low', 'moderate'],
    description: 'Slow, restorative poses held for longer to release deep tension.',
    steps: [
      'Child\'s pose - 3 minutes',
      'Reclining butterfly - 5 minutes',
      'Supine twist (each side) - 3 minutes',
      'Legs up the wall - 5 minutes',
      'Savasana - 5 minutes',
    ],
    rootWounds: ['unworthiness', 'performance', 'perfectionism', 'control', 'repression'],
  },
  {
    id: 'intuitive-dance',
    name: 'Intuitive Movement Dance',
    pillar: 'movement',
    duration: 15,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Move your body however it wants to move - no rules, pure expression.',
    steps: [
      'Put on music that matches your mood',
      'Close your eyes or dim the lights',
      'Start moving however feels good',
      'Don\'t perform - this is just for you',
      'Let emotions move through you',
      'End with stillness and notice how you feel',
    ],
    rootWounds: ['shame', 'invisibility', 'repression', 'perfectionism', 'rejection'],
  },
  {
    id: 'nature-walk',
    name: 'Grounding Nature Walk',
    pillar: 'movement',
    duration: 30,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Walk in nature to ground, reset, and reconnect with your body.',
    steps: [
      'Go outside to a natural space',
      'Walk at whatever pace feels good',
      'Notice 5 things you can see',
      'Notice 4 things you can hear',
      'Notice 3 things you can feel',
      'Let your body lead the pace',
    ],
    rootWounds: ['powerlessness', 'enmeshment', 'control', 'comparison', 'scarcity'],
  },
  {
    id: 'desk-stretches',
    name: 'Tension Release Stretches',
    pillar: 'movement',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Quick stretches to release tension from shoulders, neck, and back.',
    steps: [
      'Shoulder rolls forward and back - 10 each',
      'Neck stretches side to side - hold 30 seconds',
      'Cat-cow if you can get on the floor',
      'Hip circles standing',
      'Gentle twists',
    ],
    rootWounds: ['criticism', 'performance', 'perfectionism', 'unworthiness'],
  },

  // JOURNALING
  {
    id: 'wound-reflection',
    name: 'Root Wound Reflection',
    pillar: 'journaling',
    duration: 15,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Explore and witness a root wound without judgment.',
    steps: [
      'Choose the wound that feels most tender today',
      'Write: "When this wound is active, I..."',
      'Write: "This wound wants me to know..."',
      'Write: "What I need when this wound is tender..."',
      'Write: "I am learning that..."',
      'End with one affirmation',
    ],
    rootWounds: ['abandonment', 'unworthiness', 'betrayal', 'shame', 'rejection', 'powerlessness', 'criticism', 'scarcity', 'enmeshment', 'performance', 'perfectionism', 'control', 'comparison', 'repression', 'invisibility'],
  },
  {
    id: 'morning-pages',
    name: 'Stream of Consciousness Writing',
    pillar: 'journaling',
    duration: 15,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Write whatever comes to mind without editing or judgment.',
    steps: [
      'Set timer for 15 minutes',
      'Write continuously without stopping',
      'Don\'t edit, cross out, or judge',
      'If you get stuck, write "I don\'t know what to write"',
      'Let whatever needs to come out, come out',
      'You don\'t need to re-read it',
    ],
    rootWounds: ['repression', 'perfectionism', 'criticism', 'invisibility', 'shame'],
  },
  {
    id: 'gratitude-practice',
    name: 'Embodied Gratitude',
    pillar: 'journaling',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Notice what you\'re grateful for - especially the small things.',
    steps: [
      'Write 3 things you\'re grateful for today',
      'They can be tiny: hot coffee, clean water, a text from a friend',
      'For each one, notice how it feels in your body',
      'Place hand on heart and breathe in that feeling',
    ],
    rootWounds: ['scarcity', 'comparison', 'unworthiness', 'criticism'],
  },
  {
    id: 'anger-letter',
    name: 'Unsent Anger Letter',
    pillar: 'journaling',
    duration: 30,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Write out your rage without censoring - then burn or destroy it.',
    steps: [
      'Write a letter to whoever/whatever hurt you',
      'Don\'t hold back - this is NEVER getting sent',
      'Use profanity, be messy, tell the truth',
      'Let yourself feel the anger fully',
      'When complete, burn or tear it up',
      'Release it',
    ],
    rootWounds: ['betrayal', 'powerlessness', 'invisibility', 'repression', 'enmeshment'],
  },

  // BOUNDARIES
  {
    id: 'boundary-check',
    name: 'Boundary Inventory',
    pillar: 'boundaries',
    duration: 15,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Assess where your boundaries are solid and where they need strengthening.',
    steps: [
      'List your current commitments',
      'For each one, ask: "Is this a yes, a no, or a maybe?"',
      'Notice which ones make your body tense',
      'Write: "A boundary I need to set is..."',
      'Write: "What\'s stopping me is..."',
      'Write: "One small step I can take is..."',
    ],
    rootWounds: ['enmeshment', 'abandonment', 'unworthiness', 'invisibility', 'powerlessness'],
  },
  {
    id: 'no-practice',
    name: 'Practice Saying No',
    pillar: 'boundaries',
    duration: 5,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Literally practice saying no out loud to build the muscle.',
    steps: [
      'Stand in front of mirror',
      'Say "No" out loud',
      'Try different versions: "No, I can\'t." "No, thank you." "That doesn\'t work for me."',
      'Notice how it feels in your body',
      'Say it 10 times',
      'Breathe and acknowledge this is hard AND important',
    ],
    rootWounds: ['enmeshment', 'abandonment', 'unworthiness', 'invisibility', 'rejection'],
  },
  {
    id: 'energy-audit',
    name: 'Where is My Energy Going?',
    pillar: 'boundaries',
    duration: 15,
    energyLevel: ['depleted', 'low', 'moderate'],
    description: 'Identify energy leaks and over-giving patterns.',
    steps: [
      'Draw a circle representing your energy',
      'Divide it into sections for different areas of life',
      'Notice where the biggest sections are',
      'Ask: "Is this where I WANT my energy to go?"',
      'Identify one energy leak you can close',
      'Write: "I reclaim my energy by..."',
    ],
    rootWounds: ['enmeshment', 'unworthiness', 'performance', 'scarcity', 'invisibility'],
  },

  // REST
  {
    id: 'restorative-nap',
    name: 'Intentional Rest',
    pillar: 'rest',
    duration: 30,
    energyLevel: ['depleted', 'low'],
    description: 'Permission to rest - not because you earned it, but because you need it.',
    steps: [
      'Set a timer for 20-30 minutes',
      'Lie down somewhere comfortable',
      'Place hand on heart and say: "Rest is productive"',
      'Close your eyes - sleep or don\'t, both are okay',
      'No phone, no guilt',
    ],
    rootWounds: ['unworthiness', 'performance', 'scarcity', 'perfectionism'],
  },
  {
    id: 'do-nothing',
    name: '10 Minutes of Nothing',
    pillar: 'rest',
    duration: 15,
    energyLevel: ['depleted', 'low', 'moderate'],
    description: 'Practice doing absolutely nothing - the hardest and most important thing.',
    steps: [
      'Sit or lie down',
      'Set timer for 10 minutes',
      'Do nothing - no phone, no reading, no planning',
      'Just be',
      'Notice the discomfort of not producing',
      'Stay anyway',
    ],
    rootWounds: ['performance', 'unworthiness', 'perfectionism', 'control'],
  },
  {
    id: 'bath-ritual',
    name: 'Healing Bath Ritual',
    pillar: 'rest',
    duration: 30,
    energyLevel: ['depleted', 'low', 'moderate'],
    description: 'A sacred bath to wash away what\'s not yours and restore yourself.',
    steps: [
      'Run a warm bath with Epsom salt',
      'Add essential oils if you have them (lavender, rose)',
      'Light a candle',
      'As you soak, visualize releasing what\'s not yours',
      'Say: "I wash away what is not mine to carry"',
      'Rest for at least 20 minutes',
    ],
    rootWounds: ['enmeshment', 'shame', 'betrayal', 'repression', 'scarcity'],
  },

  // NOURISHMENT
  {
    id: 'mindful-eating',
    name: 'One Mindful Meal',
    pillar: 'nourishment',
    duration: 30,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Eat one meal with presence and without distraction.',
    steps: [
      'Prepare or order something nourishing',
      'Sit at a table - no phone, no TV',
      'Look at your food and appreciate it',
      'Take small bites and chew slowly',
      'Notice flavors, textures, how your body responds',
      'Thank yourself for this nourishment',
    ],
    rootWounds: ['repression', 'unworthiness', 'performance', 'scarcity'],
  },
  {
    id: 'hydration-ritual',
    name: 'Intentional Hydration',
    pillar: 'nourishment',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Drink water with intention and gratitude.',
    steps: [
      'Fill a glass with water',
      'Hold it and take a breath',
      'Say: "I am nourishing my body"',
      'Drink slowly, feeling the water hydrate you',
      'Notice how your body receives it',
      'Do this 3x today',
    ],
    rootWounds: ['unworthiness', 'scarcity', 'repression', 'performance'],
  },
  {
    id: 'supplement-check',
    name: 'Supplement Support Check-In',
    pillar: 'nourishment',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Review what your body might need based on your cycle phase.',
    steps: [
      'Check which cycle phase you\'re in',
      'Menstrual: Iron, magnesium, vitamin C',
      'Follicular: B vitamins, omega-3s',
      'Ovulatory: Antioxidants, calcium',
      'Luteal: Magnesium, B6, evening primrose',
      'Take what you have access to - something is better than nothing',
    ],
    rootWounds: ['unworthiness', 'scarcity', 'powerlessness'],
  },

  // SPIRITUAL
  {
    id: 'altar-work',
    name: 'Tend Your Altar',
    pillar: 'spiritual',
    duration: 15,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Create or tend to a sacred space for your healing journey.',
    steps: [
      'Choose a small surface in your home',
      'Place items that feel sacred: candle, photo, crystal, flower',
      'Light a candle',
      'Speak your intention out loud',
      'Sit in front of it for a few minutes',
      'This is YOUR spiritual practice - it can look however you want',
    ],
    rootWounds: ['shame', 'powerlessness', 'invisibility', 'repression'],
  },
  {
    id: 'meditation-simple',
    name: 'Simple Breath Meditation',
    pillar: 'spiritual',
    duration: 15,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Return to your breath, return to yourself.',
    steps: [
      'Sit comfortably, spine supported',
      'Close your eyes',
      'Notice your breath without changing it',
      'When your mind wanders (it will), gently return to breath',
      'That\'s it - there\'s no "doing it wrong"',
      'Continue for 10-15 minutes',
    ],
    rootWounds: ['control', 'perfectionism', 'criticism', 'performance'],
  },
  {
    id: 'prayer-practice',
    name: 'Conversational Prayer',
    pillar: 'spiritual',
    duration: 5,
    energyLevel: ['depleted', 'low', 'moderate', 'high'],
    description: 'Talk to the Divine, your ancestors, or your higher self - however you understand it.',
    steps: [
      'Place hand on heart',
      'Speak out loud or silently',
      'Tell the truth about how you\'re feeling',
      'Ask for what you need',
      'Listen for the response (might come later)',
      'Say thank you',
    ],
    rootWounds: ['abandonment', 'powerlessness', 'invisibility', 'betrayal', 'scarcity'],
  },
  {
    id: 'ancestor-connection',
    name: 'Ancestral Wisdom Connection',
    pillar: 'spiritual',
    duration: 15,
    energyLevel: ['low', 'moderate', 'high'],
    description: 'Connect with the wisdom of those who came before you.',
    steps: [
      'Light a candle for your ancestors',
      'Say their names if you know them',
      'If you don\'t, say: "To the ancestors I know and those I don\'t"',
      'Ask: "What wisdom do I need today?"',
      'Sit quietly and listen',
      'Journal what comes through',
    ],
    rootWounds: ['abandonment', 'shame', 'powerlessness', 'invisibility', 'betrayal'],
  },
];

export const getRitualById = (id: string): Ritual | undefined => {
  return ritualsData.find(ritual => ritual.id === id);
};

export const getRitualsByWound = (woundId: string): Ritual[] => {
  return ritualsData.filter(ritual => ritual.rootWounds.includes(woundId));
};

export const getRitualsByEnergy = (energyLevel: string): Ritual[] => {
  return ritualsData.filter(ritual =>
    ritual.energyLevel.includes(energyLevel as any)
  );
};

export const getRitualsByPillar = (pillar: string): Ritual[] => {
  return ritualsData.filter(ritual => ritual.pillar === pillar);
};

export const getRitualsByDuration = (maxDuration: number): Ritual[] => {
  return ritualsData.filter(ritual => ritual.duration <= maxDuration);
};

export const getMatchedRituals = (
  woundIds: string[],
  energyLevel: string,
  timeAvailable: number
): Ritual[] => {
  const filtered = ritualsData.filter(ritual => {
    const matchesWound = woundIds.some(woundId => ritual.rootWounds.includes(woundId));
    const matchesEnergy = ritual.energyLevel.includes(energyLevel as any);
    const matchesTime = ritual.duration <= timeAvailable;
    return matchesWound && matchesEnergy && matchesTime;
  });

  // Return up to 3 diverse rituals from different pillars
  const diverse: Ritual[] = [];
  const pillarsUsed = new Set<string>();

  for (const ritual of filtered) {
    if (!pillarsUsed.has(ritual.pillar) && diverse.length < 3) {
      diverse.push(ritual);
      pillarsUsed.add(ritual.pillar);
    }
  }

  // If we have fewer than 3, add more from the same pillars
  if (diverse.length < 3) {
    for (const ritual of filtered) {
      if (!diverse.includes(ritual) && diverse.length < 3) {
        diverse.push(ritual);
      }
    }
  }

  return diverse;
};
