import React from 'react';
import { AdAnalysis } from '../types';

interface HistoryViewProps {
  analysisResults?: AdAnalysis[];
  onClearResults?: () => void;
  onShareResult?: (result: AdAnalysis) => void;
  onDownloadResult?: (result: AdAnalysis) => void;
  onOpenResult?: (result: AdAnalysis, image?: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  analysisResults = [],
  onClearResults,
  onShareResult,
  onDownloadResult,
  onOpenResult,
}) => {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Verlauf</h1>
        {analysisResults.length > 0 && onClearResults && (
          <button
            onClick={onClearResults}
            className="text-sm text-red-600 hover:underline"
          >
            Alles löschen
          </button>
        )}
      </div>

      {analysisResults.length === 0 && (
        <p className="mt-4 text-slate-600">Noch keine Analysen vorhanden.</p>
      )}

      <ul className="mt-6 space-y-3">
        {analysisResults.map((result, i) => (
          <li key={`${result.title}-${i}`} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{result.title}</p>
                <p className="text-sm text-slate-500">
                  {result.price_estimate} · {result.condition}
                </p>
              </div>
              <div className="flex gap-3 text-sm">
                {onOpenResult && (
                  <button onClick={() => onOpenResult(result)} className="text-blue-600 hover:underline">
                    Öffnen
                  </button>
                )}
                {onShareResult && (
                  <button onClick={() => onShareResult(result)} className="text-slate-600 hover:underline">
                    Teilen
                  </button>
                )}
                {onDownloadResult && (
                  <button onClick={() => onDownloadResult(result)} className="text-slate-600 hover:underline">
                    Download
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
