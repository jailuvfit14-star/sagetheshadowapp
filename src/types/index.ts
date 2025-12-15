export type RootWound = {
  id: string;
  name: string;
  description: string;
  howItShowsUp: string[];
  cyclePhaseConnections: {
    phase: CyclePhase;
    description: string;
  }[];
  physicalSymptoms: string[];
  affirmations: string[];
};

export type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

export type EnergyLevel = 'depleted' | 'low' | 'moderate' | 'high';

export type WellnessPillar =
  | 'nervous-system'
  | 'movement'
  | 'journaling'
  | 'boundaries'
  | 'rest'
  | 'nourishment'
  | 'spiritual';

export type Ritual = {
  id: string;
  name: string;
  pillar: WellnessPillar;
  duration: 5 | 15 | 30;
  energyLevel: EnergyLevel[];
  description: string;
  steps: string[];
  rootWounds: string[];
};

export type DailyCheckIn = {
  id: string;
  date: Date;
  boundaryStruggles: string;
  triggers: string[];
  physicalSymptoms: string[];
  energyLevel: EnergyLevel;
  cyclePhase?: CyclePhase;
  mood: string;
  notes?: string;
};

export type CycleEntry = {
  id: string;
  date: Date;
  phase: CyclePhase;
  energyLevel: EnergyLevel;
  symptoms: string[];
  mood: string;
  activeWounds: string[];
};

export type BodyWisdomSymptom = {
  id: string;
  name: string;
  category: 'pain' | 'cycle' | 'energy' | 'digestion' | 'mood';
  whatBodyIsSaying: string;
  rootWoundConnections: string[];
  cyclePhasePatterns: {
    phase: CyclePhase;
    description: string;
  }[];
  supportStrategies: string[];
  whenToSeekHelp: string[];
};

export type UserProfile = {
  id: string;
  name?: string;
  tracksFullCycle: boolean;
  cycleLength?: number;
  lastPeriodDate?: Date;
  onboardingComplete: boolean;
  activeWounds: string[];
  preferences: {
    reminders: boolean;
    reminderTime?: string;
  };
};

export type Pattern = {
  id: string;
  type: 'wound-cycle' | 'symptom-cycle' | 'wound-symptom';
  description: string;
  confidence: number;
  dataPoints: number;
  insights: string[];
};
