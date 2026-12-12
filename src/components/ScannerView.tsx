import React from 'react';
import { AdAnalysis } from '../types';

interface ScannerViewProps {
  onAnalysisComplete?: (result: AdAnalysis, image: string) => void;
  onCancel?: () => void;
}

export const ScannerView: React.FC<ScannerViewProps> = ({ onCancel }) => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Scanner</h1>
      <p className="mt-2 text-slate-600">Scanner-Funktion goes here</p>
      {onCancel && (
        <button
          onClick={onCancel}
          className="mt-6 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800"
        >
          Abbrechen
        </button>
      )}
    </div>
  );
};
