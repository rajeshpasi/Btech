import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const UserContext = createContext();

const DEFAULT_USER = {
  name: 'Arjun Sharma',
  email: 'arjun.sharma@university.edu',
  avatar: null,
  initials: 'AS',
  program: 'B.Tech CSE',
  year: '3rd Year',
  semester: '5th Semester',
};

const DEFAULT_PREFERENCES = {
  interests: ['Data Structures', 'Machine Learning', 'Operating Systems'],
  examDate: null, // ISO string
  dailyGoalsDone: [], // IDs of completed daily goals
};

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function UserProvider({ children }) {
  const [user, setUserState] = useState(() => {
    try {
      const saved = localStorage.getItem('learnai-user');
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [preferences, setPreferencesState] = useState(() => {
    try {
      const saved = localStorage.getItem('learnai-prefs');
      return saved ? JSON.parse(saved) : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  // Persist user
  useEffect(() => {
    localStorage.setItem('learnai-user', JSON.stringify(user));
  }, [user]);

  // Persist preferences
  useEffect(() => {
    localStorage.setItem('learnai-prefs', JSON.stringify(preferences));
  }, [preferences]);

  const setUser = useCallback((updates) => {
    setUserState((prev) => {
      const next = typeof updates === 'function' ? updates(prev) : { ...prev, ...updates };
      // Auto-update initials when name changes
      if (next.name !== prev.name) {
        next.initials = getInitials(next.name);
      }
      return next;
    });
  }, []);

  const setPreferences = useCallback((updates) => {
    setPreferencesState((prev) =>
      typeof updates === 'function' ? updates(prev) : { ...prev, ...updates }
    );
  }, []);

  const toggleInterest = useCallback((interest) => {
    setPreferencesState((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  }, []);

  const setExamDate = useCallback((date) => {
    setPreferencesState((prev) => ({ ...prev, examDate: date }));
  }, []);

  const toggleDailyGoal = useCallback((goalId) => {
    setPreferencesState((prev) => {
      const exists = prev.dailyGoalsDone.includes(goalId);
      return {
        ...prev,
        dailyGoalsDone: exists
          ? prev.dailyGoalsDone.filter((id) => id !== goalId)
          : [...prev.dailyGoalsDone, goalId],
      };
    });
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        preferences,
        setPreferences,
        toggleInterest,
        setExamDate,
        toggleDailyGoal,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
};
