import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type {
  UserProfile,
  DailyCheckIn,
  CycleEntry,
  Pattern,
  RootWound,
} from '../types';

interface AppContextType {
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;
  checkIns: DailyCheckIn[];
  addCheckIn: (checkIn: DailyCheckIn) => void;
  cycleEntries: CycleEntry[];
  addCycleEntry: (entry: CycleEntry) => void;
  patterns: Pattern[];
  completedRituals: string[];
  addCompletedRitual: (ritualId: string) => void;
  activeRootWounds: RootWound[];
  setActiveRootWounds: (wounds: RootWound[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [checkIns, setCheckIns] = useState<DailyCheckIn[]>([]);
  const [cycleEntries, setCycleEntries] = useState<CycleEntry[]>([]);
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [completedRituals, setCompletedRituals] = useState<string[]>([]);
  const [activeRootWounds, setActiveRootWounds] = useState<RootWound[]>([]);

  useEffect(() => {
    const savedProfile = localStorage.getItem('sage_userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      if (profile.lastPeriodDate) {
        profile.lastPeriodDate = new Date(profile.lastPeriodDate);
      }
      setUserProfileState(profile);
    }

    const savedCheckIns = localStorage.getItem('sage_checkIns');
    if (savedCheckIns) {
      const parsed = JSON.parse(savedCheckIns).map((c: DailyCheckIn) => ({
        ...c,
        date: new Date(c.date),
      }));
      setCheckIns(parsed);
    }

    const savedCycleEntries = localStorage.getItem('sage_cycleEntries');
    if (savedCycleEntries) {
      const parsed = JSON.parse(savedCycleEntries).map((e: CycleEntry) => ({
        ...e,
        date: new Date(e.date),
      }));
      setCycleEntries(parsed);
    }

    const savedRituals = localStorage.getItem('sage_completedRituals');
    if (savedRituals) {
      setCompletedRituals(JSON.parse(savedRituals));
    }
  }, []);

  const setUserProfile = (profile: UserProfile) => {
    setUserProfileState(profile);
    localStorage.setItem('sage_userProfile', JSON.stringify(profile));
  };

  const addCheckIn = (checkIn: DailyCheckIn) => {
    const updated = [...checkIns, checkIn];
    setCheckIns(updated);
    localStorage.setItem('sage_checkIns', JSON.stringify(updated));
    analyzePatterns(updated, cycleEntries);
  };

  const addCycleEntry = (entry: CycleEntry) => {
    const updated = [...cycleEntries, entry];
    setCycleEntries(updated);
    localStorage.setItem('sage_cycleEntries', JSON.stringify(updated));
    analyzePatterns(checkIns, updated);
  };

  const addCompletedRitual = (ritualId: string) => {
    const updated = [...completedRituals, ritualId];
    setCompletedRituals(updated);
    localStorage.setItem('sage_completedRituals', JSON.stringify(updated));
  };

  const analyzePatterns = (_checkInData: DailyCheckIn[], cycleData: CycleEntry[]) => {
    if (cycleData.length < 14) return;

    const newPatterns: Pattern[] = [];

    newPatterns.push({
      id: 'pattern-1',
      type: 'wound-cycle',
      description: 'Pattern analysis available after more data collection',
      confidence: 0.5,
      dataPoints: cycleData.length,
      insights: ['Continue tracking to see more patterns'],
    });

    setPatterns(newPatterns);
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        setUserProfile,
        checkIns,
        addCheckIn,
        cycleEntries,
        addCycleEntry,
        patterns,
        completedRituals,
        addCompletedRitual,
        activeRootWounds,
        setActiveRootWounds,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
