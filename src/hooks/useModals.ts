import { useCallback } from 'react';

export const useModals = () => {
  const openAuthModal = useCallback(() => {
    // TODO: Open auth modal
    console.log('Auth modal opened');
  }, []);

  const openShareModal = useCallback(() => {
    // TODO: Open share modal
    console.log('Share modal opened');
  }, []);

  const closeAllModals = useCallback(() => {
    // TODO: Close all modals
  }, []);

  return { openAuthModal, openShareModal, closeAllModals };
};
