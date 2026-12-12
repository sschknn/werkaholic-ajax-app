import React, { createContext, useContext, useState } from 'react';

interface OnboardingContextType {
  hasCompletedOnboarding: boolean;
  markCompleted: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};

export const OnboardingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasCompleted, setHasCompleted] = useState(false);

  const markCompleted = () => setHasCompleted(true);

  return React.createElement(
    OnboardingContext.Provider,
    { value: { hasCompletedOnboarding: hasCompleted, markCompleted } },
    children
  );
};
