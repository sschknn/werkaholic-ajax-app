import { useCallback, useState } from 'react';
import { AdAnalysis } from '../types';

/**
 * Zentraler State für alle Modals / Overlays der App.
 * Wird von AppContent genutzt, um Öffnen/Schließen und die aktuell
 * ausgewählten Ergebnisse zu verwalten.
 */
export const useModals = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showAdView, setShowAdView] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedResult, setSelectedResult] = useState<AdAnalysis | null>(null);
  const [selectedAdImage, setSelectedAdImage] = useState<string | undefined>(undefined);

  const openAuthModal = useCallback(() => setShowAuthModal(true), []);
  const closeAuthModal = useCallback(() => setShowAuthModal(false), []);

  const openShareModal = useCallback((result?: AdAnalysis) => {
    if (result) setSelectedResult(result);
    setShowShareModal(true);
  }, []);
  const closeShareModal = useCallback(() => setShowShareModal(false), []);

  const openAdView = useCallback((result: AdAnalysis, image?: string) => {
    setSelectedResult(result);
    setSelectedAdImage(image);
    setShowAdView(true);
  }, []);
  const closeAdView = useCallback(() => {
    setShowAdView(false);
    setSelectedAdImage(undefined);
  }, []);

  const openFeedbackModal = useCallback(() => setShowFeedbackModal(true), []);
  const closeFeedbackModal = useCallback(() => setShowFeedbackModal(false), []);

  const openPaymentModal = useCallback((result?: AdAnalysis) => {
    if (result) setSelectedResult(result);
    setShowPaymentModal(true);
  }, []);
  const closePaymentModal = useCallback(() => setShowPaymentModal(false), []);

  const closeAllModals = useCallback(() => {
    setShowAuthModal(false);
    setShowShareModal(false);
    setShowAdView(false);
    setShowFeedbackModal(false);
    setShowPaymentModal(false);
  }, []);

  return {
    // State
    showAuthModal,
    showShareModal,
    showAdView,
    showFeedbackModal,
    showPaymentModal,
    selectedResult,
    selectedAdImage,
    // Aktionen
    openAuthModal,
    closeAuthModal,
    openShareModal,
    closeShareModal,
    openAdView,
    closeAdView,
    openFeedbackModal,
    closeFeedbackModal,
    openPaymentModal,
    closePaymentModal,
    closeAllModals,
  };
};
