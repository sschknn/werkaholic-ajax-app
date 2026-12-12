import React from 'react';
import { AdAnalysis } from '../types';

interface DashboardViewProps {
  analysisResults?: AdAnalysis[];
  onDownloadBulkReport?: (results: AdAnalysis[]) => void;
  onDownloadKleinanzeigenZIP?: (results: AdAnalysis[]) => void;
  onAnalysisComplete?: (result: AdAnalysis, image: string) => void;
  onOpenKleinanzeige?: (id: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  analysisResults = [],
  onDownloadBulkReport,
  onDownloadKleinanzeigenZIP,
  onOpenKleinanzeige,
}) => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-slate-600">
        {analysisResults.length} Analysen vorhanden
      </p>

      {analysisResults.length > 0 && (
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => onDownloadBulkReport?.(analysisResults)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Sammelbericht herunterladen
          </button>
          <button
            onClick={() => onDownloadKleinanzeigenZIP?.(analysisResults)}
            className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800"
          >
            Kleinanzeigen ZIP
          </button>
        </div>
      )}

      <ul className="mt-8 space-y-3">
        {analysisResults.map((result, i) => (
          <li key={`${result.title}-${i}`} className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <p className="font-semibold">{result.title}</p>
              <p className="text-sm text-slate-500">{result.price_estimate}</p>
            </div>
            {onOpenKleinanzeige && (
              <button
                onClick={() => onOpenKleinanzeige(String(i))}
                className="text-blue-600 hover:underline text-sm"
              >
                Inserat öffnen
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
