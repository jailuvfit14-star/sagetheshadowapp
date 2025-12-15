import type { DailyCheckIn, RootWound, CyclePhase } from '../types';
import { rootWoundsData } from '../data/rootWounds';

interface WoundMatch {
  wound: RootWound;
  confidence: number;
  reasons: string[];
}

/**
 * Analyzes check-in responses to identify which root wounds might be active
 */
export const analyzeActiveWounds = (checkIn: DailyCheckIn): WoundMatch[] => {
  const matches: WoundMatch[] = [];

  for (const wound of rootWoundsData) {
    let confidence = 0;
    const reasons: string[] = [];

    // Check boundary struggles
    if (checkIn.boundaryStruggles) {
      const boundaryText = checkIn.boundaryStruggles.toLowerCase();

      // Enmeshment indicators
      if (wound.id === 'enmeshment' && (
        boundaryText.includes('said yes') ||
        boundaryText.includes('couldn\'t say no') ||
        boundaryText.includes('gave too much') ||
        boundaryText.includes('lost myself')
      )) {
        confidence += 0.3;
        reasons.push('Difficulty with boundaries');
      }

      // Unworthiness indicators
      if (wound.id === 'unworthiness' && (
        boundaryText.includes('not enough') ||
        boundaryText.includes('prove') ||
        boundaryText.includes('deserve')
      )) {
        confidence += 0.3;
        reasons.push('Feeling undeserving');
      }

      // Abandonment indicators
      if (wound.id === 'abandonment' && (
        boundaryText.includes('afraid') ||
        boundaryText.includes('leave') ||
        boundaryText.includes('reject')
      )) {
        confidence += 0.3;
        reasons.push('Fear of abandonment affecting boundaries');
      }
    }

    // Check triggers
    for (const trigger of checkIn.triggers) {
      const triggerText = trigger.toLowerCase();

      // Criticism wound
      if (wound.id === 'criticism' && (
        triggerText.includes('criticized') ||
        triggerText.includes('judged') ||
        triggerText.includes('feedback') ||
        triggerText.includes('dismissed')
      )) {
        confidence += 0.25;
        reasons.push('Triggered by criticism or judgment');
      }

      // Betrayal wound
      if (wound.id === 'betrayal' && (
        triggerText.includes('lied') ||
        triggerText.includes('trust') ||
        triggerText.includes('betray')
      )) {
        confidence += 0.25;
        reasons.push('Trust was broken');
      }

      // Invisibility wound
      if (wound.id === 'invisibility' && (
        triggerText.includes('ignored') ||
        triggerText.includes('unseen') ||
        triggerText.includes('dismissed') ||
        triggerText.includes('interrupted')
      )) {
        confidence += 0.25;
        reasons.push('Feeling unseen or unheard');
      }

      // Rejection wound
      if (wound.id === 'rejection' && (
        triggerText.includes('rejected') ||
        triggerText.includes('excluded') ||
        triggerText.includes('left out')
      )) {
        confidence += 0.25;
        reasons.push('Experienced rejection');
      }

      // Comparison wound
      if (wound.id === 'comparison' && (
        triggerText.includes('compared') ||
        triggerText.includes('better than') ||
        triggerText.includes('jealous') ||
        triggerText.includes('social media')
      )) {
        confidence += 0.25;
        reasons.push('Comparing yourself to others');
      }

      // Control wound
      if (wound.id === 'control' && (
        triggerText.includes('out of control') ||
        triggerText.includes('uncertain') ||
        triggerText.includes('chaos')
      )) {
        confidence += 0.25;
        reasons.push('Loss of control or certainty');
      }
    }

    // Check physical symptoms
    for (const symptom of checkIn.physicalSymptoms) {
      const symptomText = symptom.toLowerCase();

      // Match symptoms to wounds
      for (const woundSymptom of wound.physicalSymptoms) {
        const woundSymptomText = woundSymptom.toLowerCase();

        if (
          symptomText.includes(woundSymptomText) ||
          woundSymptomText.includes(symptomText) ||
          (symptomText.includes('chest') && woundSymptomText.includes('chest')) ||
          (symptomText.includes('stomach') && woundSymptomText.includes('stomach')) ||
          (symptomText.includes('jaw') && woundSymptomText.includes('jaw')) ||
          (symptomText.includes('headache') && woundSymptomText.includes('headache'))
        ) {
          confidence += 0.15;
          reasons.push(`Physical symptom: ${symptom}`);
          break;
        }
      }
    }

    // Check cycle phase connections
    if (checkIn.cyclePhase) {
      const phaseConnection = wound.cyclePhaseConnections.find(
        conn => conn.phase === checkIn.cyclePhase
      );
      if (phaseConnection) {
        confidence += 0.1;
        reasons.push(`Often appears in ${checkIn.cyclePhase} phase`);
      }
    }

    // Check energy level
    if (checkIn.energyLevel === 'depleted' || checkIn.energyLevel === 'low') {
      if (['unworthiness', 'performance', 'scarcity', 'perfectionism'].includes(wound.id)) {
        confidence += 0.1;
        reasons.push('Low energy pattern');
      }
    }

    // Check mood
    if (checkIn.mood) {
      const moodText = checkIn.mood.toLowerCase();

      if (wound.id === 'shame' && (
        moodText.includes('ashamed') ||
        moodText.includes('dirty') ||
        moodText.includes('broken')
      )) {
        confidence += 0.2;
        reasons.push('Shame-based mood');
      }

      if (wound.id === 'powerlessness' && (
        moodText.includes('helpless') ||
        moodText.includes('powerless') ||
        moodText.includes('stuck')
      )) {
        confidence += 0.2;
        reasons.push('Feeling powerless');
      }

      if (wound.id === 'repression' && (
        moodText.includes('numb') ||
        moodText.includes('disconnected') ||
        moodText.includes('nothing')
      )) {
        confidence += 0.2;
        reasons.push('Emotional numbness');
      }
    }

    // If confidence is above threshold, add to matches
    if (confidence >= 0.15 && reasons.length > 0) {
      matches.push({
        wound,
        confidence: Math.min(confidence, 1), // Cap at 1
        reasons,
      });
    }
  }

  // Sort by confidence (highest first)
  matches.sort((a, b) => b.confidence - a.confidence);

  // Return top 3 matches
  return matches.slice(0, 3);
};

/**
 * Generates an insight message based on the wound match
 */
export const generateInsightMessage = (match: WoundMatch): string => {
  const { wound, confidence } = match;

  if (confidence >= 0.5) {
    return `It sounds like your **${wound.name}** wound might be particularly tender today.`;
  } else if (confidence >= 0.3) {
    return `I'm noticing some **${wound.name}** patterns showing up.`;
  } else {
    return `Your **${wound.name}** wound may be asking for attention.`;
  }
};

/**
 * Gets cycle-specific insight for a wound
 */
export const getCycleInsight = (wound: RootWound, phase?: CyclePhase): string | null => {
  if (!phase) return null;

  const connection = wound.cyclePhaseConnections.find(conn => conn.phase === phase);
  return connection ? connection.description : null;
};
