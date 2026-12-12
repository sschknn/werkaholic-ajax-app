import React from 'react';
import { AdAnalysis } from '../types';

interface AdViewProps {
  result?: AdAnalysis | null;
  imageData?: string;
  onBack?: () => void;
  onSave?: (result: AdAnalysis) => void;
}

export const AdView: React.FC<AdViewProps> = ({ result, imageData, onBack, onSave }) => {
  if (!result) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Werbungsanalyse</h1>
        <p className="mt-2 text-slate-600">Kein Inserat ausgewählt.</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 bg-white overflow-auto">
      <div className="max-w-3xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">{result.title}</h1>
          {onBack && (
            <button onClick={onBack} className="text-slate-600 hover:text-slate-900">
              ← Zurück
            </button>
          )}
        </div>

        {imageData && (
          <img src={imageData} alt={result.title} className="w-full max-h-96 object-contain rounded-xl bg-slate-100 mb-6" />
        )}

        <dl className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-100 rounded-xl p-4">
            <dt className="text-xs uppercase text-slate-500">Preis</dt>
            <dd className="font-semibold">{result.price_estimate}</dd>
          </div>
          <div className="bg-slate-100 rounded-xl p-4">
            <dt className="text-xs uppercase text-slate-500">Zustand</dt>
            <dd className="font-semibold">{result.condition}</dd>
          </div>
          <div className="bg-slate-100 rounded-xl p-4">
            <dt className="text-xs uppercase text-slate-500">Kategorie</dt>
            <dd className="font-semibold">{result.category}</dd>
          </div>
          <div className="bg-slate-100 rounded-xl p-4">
            <dt className="text-xs uppercase text-slate-500">Keywords</dt>
            <dd className="font-semibold">{result.keywords?.join(', ')}</dd>
          </div>
        </dl>

        <p className="text-slate-700 whitespace-pre-wrap mb-6">{result.description}</p>

        {onSave && (
          <button
            onClick={() => onSave(result)}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700"
          >
            Speichern
          </button>
        )}
      </div>
    </div>
  );
};
