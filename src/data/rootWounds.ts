import type { RootWound } from '../types';

export const rootWoundsData: RootWound[] = [
  {
    id: 'abandonment',
    name: 'Abandonment',
    description: 'A deep fear of being left, rejected, or forgotten. This wound creates a pattern of clinging, people-pleasing, or pushing people away before they can leave you.',
    howItShowsUp: [
      'Difficulty being alone',
      'Hypervigilance in relationships',
      'Preemptive rejection of others',
      'Constant need for reassurance',
      'Abandoning yourself to keep others close',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'In the luteal phase, abandonment fears often intensify as progesterone drops and you turn inward. The need for connection feels more urgent.',
      },
      {
        phase: 'menstrual',
        description: 'During menstruation, you may feel more comfortable with solitude, or the wound may trigger deeper feelings of isolation.',
      },
    ],
    physicalSymptoms: [
      'Chest tightness or heart palpitations',
      'Difficulty breathing deeply',
      'Stomach anxiety or nausea',
      'Insomnia or disrupted sleep',
    ],
    affirmations: [
      'I am whole, even when I am alone',
      'I can hold myself through uncertainty',
      'My worth is not determined by others staying',
      'I trust my ability to care for myself',
    ],
  },
  {
    id: 'unworthiness',
    name: 'Unworthiness',
    description: 'A belief that you are fundamentally not enough - not deserving of love, success, rest, or joy. This wound keeps you proving, performing, and perpetually working to earn your place.',
    howItShowsUp: [
      'Chronic overachieving and burnout',
      'Difficulty receiving help or compliments',
      'Self-sabotage when things go well',
      'Comparing yourself to others constantly',
      'Apologizing excessively',
    ],
    cyclePhaseConnections: [
      {
        phase: 'follicular',
        description: 'Rising estrogen can temporarily mask unworthiness, making you feel more confident and capable.',
      },
      {
        phase: 'luteal',
        description: 'As energy naturally decreases, the unworthiness wound intensifies - rest feels like laziness, and your inner critic gets louder.',
      },
    ],
    physicalSymptoms: [
      'Chronic fatigue',
      'Tension headaches',
      'Jaw clenching or TMJ',
      'Upper back and shoulder pain',
    ],
    affirmations: [
      'I am worthy simply because I exist',
      'My value is not tied to my productivity',
      'I am allowed to rest',
      'I am enough, exactly as I am',
    ],
  },
  {
    id: 'betrayal',
    name: 'Betrayal',
    description: 'A wound formed when trust was broken - by a person, institution, or your own body. This creates hypervigilance, difficulty trusting, and a need to control outcomes.',
    howItShowsUp: [
      'Difficulty trusting others or yourself',
      'Constant vigilance for signs of deception',
      'Testing people\'s loyalty',
      'Difficulty being vulnerable',
      'Expecting the worst outcomes',
    ],
    cyclePhaseConnections: [
      {
        phase: 'ovulatory',
        description: 'During ovulation, you may feel more open to connection, but the betrayal wound can create anxiety about lowering your guard.',
      },
      {
        phase: 'menstrual',
        description: 'In menstruation, you may feel safer alone, as the veil thins and your intuition about who is safe becomes clearer.',
      },
    ],
    physicalSymptoms: [
      'Digestive issues and gut problems',
      'Lower back pain',
      'Pelvic tension',
      'Difficulty orgasming or feeling pleasure',
    ],
    affirmations: [
      'I can trust my intuition',
      'I am safe to be vulnerable with safe people',
      'Past betrayals do not define all relationships',
      'I can hold complexity - hurt and hope at once',
    ],
  },
  {
    id: 'invisibility',
    name: 'Invisibility',
    description: 'The wound of not being seen, heard, or valued for who you truly are. This creates a pattern of hiding, dimming your light, or overperforming to be noticed.',
    howItShowsUp: [
      'Making yourself small in groups',
      'Difficulty speaking up or taking up space',
      'People-pleasing to be seen',
      'Hiding your true feelings or needs',
      'Feeling like you have to earn attention',
    ],
    cyclePhaseConnections: [
      {
        phase: 'follicular',
        description: 'Rising energy can help you feel more visible and confident in expressing yourself.',
      },
      {
        phase: 'luteal',
        description: 'The invisibility wound intensifies as you turn inward - you may feel unseen AND unable to ask for what you need.',
      },
    ],
    physicalSymptoms: [
      'Throat tension or difficulty swallowing',
      'Voice changes or losing your voice',
      'Thyroid issues',
      'Chest tightness',
    ],
    affirmations: [
      'My voice matters',
      'I am allowed to take up space',
      'I don\'t have to earn the right to be seen',
      'My presence is valuable',
    ],
  },
  {
    id: 'shame',
    name: 'Shame',
    description: 'The belief that something is fundamentally wrong with you - that you are bad, dirty, or broken. Shame keeps you hiding and disconnected from your authentic self.',
    howItShowsUp: [
      'Hiding parts of yourself',
      'Difficulty with intimacy',
      'Self-destructive behaviors',
      'Perfectionism to hide "flaws"',
      'Intense fear of being "found out"',
    ],
    cyclePhaseConnections: [
      {
        phase: 'menstrual',
        description: 'Cultural shame around menstruation can compound this wound. Your period may feel like proof that your body is "wrong."',
      },
      {
        phase: 'ovulatory',
        description: 'Rising hormones can temporarily lift shame, but vulnerability in connection may trigger it.',
      },
    ],
    physicalSymptoms: [
      'Skin issues (acne, eczema, psoriasis)',
      'Digestive problems',
      'Painful periods',
      'Difficulty with sexual pleasure',
    ],
    affirmations: [
      'There is nothing wrong with me',
      'My body is not shameful',
      'I am allowed to be fully human',
      'My "flaws" are part of my wholeness',
    ],
  },
];

export const getWoundById = (id: string): RootWound | undefined => {
  return rootWoundsData.find(wound => wound.id === id);
};

export const getWoundsByPhase = (phase: string): RootWound[] => {
  return rootWoundsData.filter(wound =>
    wound.cyclePhaseConnections.some(conn => conn.phase === phase)
  );
};
