import React from 'react';
import { VIEWS, ViewType } from '../utils/constants';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  currentView?: ViewType;
  onViewChange?: (view: ViewType) => void;
  analysisResults?: unknown[];
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  title,
  currentView,
  onViewChange,
  analysisResults,
}) => {
  const pageTitle = title || 'Werkaholic AI';

  const navItems: { label: string; view: ViewType }[] = [
    { label: 'Dashboard', view: VIEWS.DASHBOARD },
    { label: 'Scanner', view: VIEWS.SCANNER },
    { label: 'Verlauf', view: VIEWS.HISTORY },
    { label: 'Einstellungen', view: VIEWS.SETTINGS },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-white text-xl font-bold">{pageTitle}</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navItems.map(({ label, view }) => (
              <button
                key={view}
                onClick={() => onViewChange?.(view)}
                className={
                  currentView === view
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-white transition-colors'
                }
              >
                {label}
              </button>
            ))}
          </div>
          {typeof analysisResults !== 'undefined' && (
            <span className="text-slate-400 text-sm">
              {analysisResults.length} Analysen
            </span>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        {children}
      </main>
    </div>
  );
};
