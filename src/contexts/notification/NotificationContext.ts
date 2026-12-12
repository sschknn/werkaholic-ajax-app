import React, { createContext, useContext, useState } from 'react';

interface NotificationContextType {
  notifications: any[];
  addNotification: (note: any) => void;
  removeNotification: (id: string) => void;
  sendPushNotification: (title: string, options?: NotificationOptions) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

const sendPushNotification = (title: string, options?: NotificationOptions) => {
  if (typeof Notification === 'undefined') return;

  const show = () => {
    try {
      new Notification(title, options);
    } catch {
      // z. B. wenn der Browser keine Notification-Objekte erlaubt
    }
  };

  if (Notification.permission === 'granted') {
    show();
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') show();
    });
  }
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const addNotification = (note: any) =>
    setNotifications(n => n.concat({ id: note.id ?? String(Date.now() + Math.random()), ...note }));
  const removeNotification = (id: string) => setNotifications(n => n.filter(note => note.id !== id));

  return React.createElement(
    NotificationContext.Provider,
    { value: { notifications, addNotification, removeNotification, sendPushNotification } },
    children
  );
};
