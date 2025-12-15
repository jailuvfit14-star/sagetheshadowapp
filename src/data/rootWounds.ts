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
  {
    id: 'rejection',
    name: 'Rejection',
    description: 'A deep fear of being rejected or not accepted for who you are. This wound causes you to play small, hide your true self, or sabotage yourself before others can reject you.',
    howItShowsUp: [
      'Playing small and hiding talents',
      'Self-sabotage when opportunities arise',
      'Extreme sensitivity to criticism',
      'Preemptive rejection of others',
      'Fear of putting yourself out there',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'Rejection sensitivity peaks in the luteal phase as you become more self-critical and anticipate judgment.',
      },
      {
        phase: 'ovulatory',
        description: 'The urge to connect can trigger rejection fears - what if they see the real you and turn away?',
      },
    ],
    physicalSymptoms: [
      'Chest tightness',
      'Facial flushing or blushing',
      'Stomach churning',
      'Tension in shoulders',
    ],
    affirmations: [
      'I am worthy of being seen fully',
      'Rejection is redirection',
      'My authentic self is my greatest gift',
      'Not everyone needs to accept me for me to be valuable',
    ],
  },
  {
    id: 'powerlessness',
    name: 'Powerlessness',
    description: 'A belief that you have no control over your life or circumstances. This wound leads to giving your power away, victim mentality, and difficulty making decisions.',
    howItShowsUp: [
      'Constant victim mentality',
      'Inability to make decisions',
      'Giving power away to others',
      'Learned helplessness',
      'Waiting for others to save you',
    ],
    cyclePhaseConnections: [
      {
        phase: 'menstrual',
        description: 'During menstruation, you may feel powerless over your body and its needs, especially in a culture that demands productivity.',
      },
      {
        phase: 'follicular',
        description: 'Rising energy can help you reclaim your power and make empowered choices.',
      },
    ],
    physicalSymptoms: [
      'Chronic fatigue',
      'Lower back weakness',
      'Difficulty standing up for long periods',
      'Digestive issues',
    ],
    affirmations: [
      'I have the power to choose my response',
      'I am the author of my story',
      'My voice matters and creates change',
      'I reclaim my power, one choice at a time',
    ],
  },
  {
    id: 'criticism',
    name: 'Criticism',
    description: 'A wound formed from harsh judgment, either from others or yourself. This creates defensiveness, inability to receive feedback, and a harsh inner critic.',
    howItShowsUp: [
      'Extreme defensiveness',
      'Cannot receive constructive feedback',
      'Harsh inner critic that tears you down',
      'Perfectionism to avoid criticism',
      'Criticizing others before they can criticize you',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'Your inner critic gets LOUD in the luteal phase. Every small mistake feels like proof of your inadequacy.',
      },
      {
        phase: 'follicular',
        description: 'The inner critic softens as estrogen rises, and you can be gentler with yourself.',
      },
    ],
    physicalSymptoms: [
      'Jaw clenching and TMJ',
      'Headaches',
      'Neck and shoulder tension',
      'Digestive problems',
    ],
    affirmations: [
      'I can learn without shame',
      'Feedback is information, not condemnation',
      'I speak to myself with kindness',
      'My worth is not tied to being perfect',
    ],
  },
  {
    id: 'scarcity',
    name: 'Scarcity',
    description: 'A belief that there is never enough - not enough resources, love, time, or energy. This wound keeps you in survival mode, hoarding, and fear.',
    howItShowsUp: [
      'Hoarding resources, time, or energy',
      'Difficulty sharing or receiving',
      'Constant anxiety about "not enough"',
      'Survival mode even when safe',
      'Jealousy when others receive',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'Scarcity fears intensify as energy naturally decreases - you fear you won\'t have enough to make it through.',
      },
      {
        phase: 'menstrual',
        description: 'The need for rest can trigger scarcity around time and productivity.',
      },
    ],
    physicalSymptoms: [
      'Chronic anxiety and hypervigilance',
      'Shallow breathing',
      'Digestive issues',
      'Insomnia',
    ],
    affirmations: [
      'There is enough for everyone, including me',
      'I trust in abundance',
      'Rest is not a luxury, it\'s essential',
      'My needs matter and can be met',
    ],
  },
  {
    id: 'enmeshment',
    name: 'Enmeshment',
    description: 'A wound of blurred boundaries where you lose yourself in relationships. You absorb others\' emotions, have no sense of self, and martyr yourself.',
    howItShowsUp: [
      'No clear boundaries with others',
      'Taking on others\' emotions as your own',
      'Losing yourself in relationships',
      'Difficulty knowing what YOU want',
      'Resentment from over-giving',
    ],
    cyclePhaseConnections: [
      {
        phase: 'ovulatory',
        description: 'The desire for connection can lead to merging too much and losing yourself.',
      },
      {
        phase: 'menstrual',
        description: 'Menstruation helps you feel your edges again and reclaim your sense of self.',
      },
    ],
    physicalSymptoms: [
      'Feeling others\' pain in your body',
      'Chronic fatigue from energy leaks',
      'Immune system issues',
      'Difficulty grounding',
    ],
    affirmations: [
      'I can love and still maintain my boundaries',
      'My identity is separate from others',
      'I am whole on my own',
      'Saying no to others is saying yes to myself',
    ],
  },
  {
    id: 'performance',
    name: 'Performance',
    description: 'A wound where your worth is tied to achievement and productivity. You cannot rest, and your value is measured by what you accomplish.',
    howItShowsUp: [
      'Worth tied to productivity',
      'Cannot rest without guilt',
      'Chronic burnout cycles',
      'Identity collapse when not achieving',
      'Ignoring body\'s needs to perform',
    ],
    cyclePhaseConnections: [
      {
        phase: 'follicular',
        description: 'High energy can feed the performance wound - you push harder and ignore warning signs.',
      },
      {
        phase: 'luteal',
        description: 'Dropping energy feels like failure. You push through instead of honoring the slowdown.',
      },
    ],
    physicalSymptoms: [
      'Chronic exhaustion',
      'Adrenal fatigue',
      'Insomnia',
      'Digestive issues',
    ],
    affirmations: [
      'My worth is not tied to my productivity',
      'Rest is productive',
      'I am valuable simply for existing',
      'Slowing down is not giving up',
    ],
  },
  {
    id: 'perfectionism',
    name: 'Perfectionism',
    description: 'A wound where nothing is ever good enough. This creates paralysis, all-or-nothing thinking, and constant dissatisfaction.',
    howItShowsUp: [
      'Nothing is ever good enough',
      'All-or-nothing thinking',
      'Paralysis and procrastination',
      'Cannot celebrate wins',
      'Constant moving of goalposts',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'Perfectionism intensifies premenstrually - everything feels wrong, and you nitpick yourself mercilessly.',
      },
      {
        phase: 'ovulatory',
        description: 'Brief windows where you feel "good enough" - but it quickly fades.',
      },
    ],
    physicalSymptoms: [
      'Tension headaches',
      'Jaw clenching',
      'Upper back pain',
      'Digestive problems',
    ],
    affirmations: [
      'Done is better than perfect',
      'I embrace "good enough"',
      'My imperfections are part of my humanity',
      'Progress, not perfection',
    ],
  },
  {
    id: 'control',
    name: 'Control',
    description: 'A wound that demands certainty and control to feel safe. This creates micromanaging, anxiety, and rigidity when life is unpredictable.',
    howItShowsUp: [
      'Micromanaging everything',
      'Anxiety when uncertain',
      'Rigidity and inflexibility',
      'Difficulty delegating',
      'Control masking fear',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'The unpredictability of PMS symptoms can trigger control wounds - you grasp tighter as your body changes.',
      },
      {
        phase: 'follicular',
        description: 'Increased predictability of energy helps you relax the need for control.',
      },
    ],
    physicalSymptoms: [
      'Chronic anxiety',
      'Digestive issues',
      'Jaw clenching',
      'High blood pressure',
    ],
    affirmations: [
      'I can trust life even when I can\'t control it',
      'Uncertainty is part of being alive',
      'Letting go is an act of courage',
      'I am safe even in the unknown',
    ],
  },
  {
    id: 'comparison',
    name: 'Comparison',
    description: 'A wound of constantly measuring yourself against others. This creates jealousy, inadequacy, and never feeling good enough.',
    howItShowsUp: [
      'Constantly comparing to others',
      'Jealousy and envy',
      'Never feeling adequate',
      'Social media spirals',
      'Cannot celebrate others\' wins',
    ],
    cyclePhaseConnections: [
      {
        phase: 'luteal',
        description: 'Comparison wounds intensify premenstrually - everyone else seems to have it together while you\'re falling apart.',
      },
      {
        phase: 'follicular',
        description: 'Rising confidence helps you focus on your own journey instead of others\'.',
      },
    ],
    physicalSymptoms: [
      'Chest tightness',
      'Anxiety',
      'Insomnia',
      'Stress headaches',
    ],
    affirmations: [
      'My journey is uniquely mine',
      'There is no competition in healing',
      'I celebrate others without diminishing myself',
      'Comparison steals my joy - I choose presence',
    ],
  },
  {
    id: 'repression',
    name: 'Repression',
    description: 'A wound of suppressing your emotions and needs. You push everything down until it explodes, or you disconnect from your body entirely.',
    howItShowsUp: [
      'Suppressing emotions and needs',
      'Explosive outbursts after holding it in',
      'Disconnect from body signals',
      'Numbness and dissociation',
      'Cannot name feelings',
    ],
    cyclePhaseConnections: [
      {
        phase: 'menstrual',
        description: 'Menstruation breaks through repression - emotions you\'ve been holding flood to the surface.',
      },
      {
        phase: 'ovulatory',
        description: 'High energy can help you bypass feelings, leading to more repression.',
      },
    ],
    physicalSymptoms: [
      'Numbness or dissociation',
      'Chronic pain with no clear cause',
      'Digestive issues',
      'Tension throughout body',
    ],
    affirmations: [
      'My emotions are safe to feel',
      'I honor my body\'s messages',
      'Expression is safer than repression',
      'I can feel and still be okay',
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
