import React from 'react';

interface SettingsViewProps {
  onFeedbackClick?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onFeedbackClick }) => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Einstellungen</h1>
      <p className="mt-2 text-slate-600">Einstellungen goes here</p>
      {onFeedbackClick && (
        <button
          onClick={onFeedbackClick}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Feedback geben
        </button>
      )}
    </div>
  );
};
