import React, { createContext, useContext, useState } from 'react';

interface SubscriptionContextType {
  subscription: any;
  loading: boolean;
  renewSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const renewSubscription = async () => {
    setLoading(true);
    try {
      // TODO: Stripe-Checkout / Verlängerung anstoßen
    } finally {
      setLoading(false);
    }
  };

  return React.createElement(
    SubscriptionContext.Provider,
    { value: { subscription, loading, renewSubscription } },
    children
  );
};
