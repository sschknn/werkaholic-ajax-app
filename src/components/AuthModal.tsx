import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface AuthModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const errorMessage = (error: unknown): string => {
  if (error && typeof error === 'object' && 'code' in error) {
    const code = String((error as { code?: string }).code);
    switch (code) {
      case 'auth/invalid-email':
        return 'Ungültige E-Mail-Adresse.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'E-Mail oder Passwort ist falsch.';
      case 'auth/email-already-in-use':
        return 'Für diese E-Mail existiert bereits ein Konto.';
      case 'auth/weak-password':
        return 'Das Passwort muss mindestens 6 Zeichen haben.';
      case 'auth/popup-closed-by-user':
        return 'Anmeldung abgebrochen.';
      case 'auth/operation-not-allowed':
        return 'Diese Anmeldemethode ist nicht aktiviert.';
      default:
        return `Fehler (${code})`;
    }
  }
  return error instanceof Error ? error.message : 'Unbekannter Fehler';
};

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen = true, onClose }) => {
  const { login, register, loginWithGoogle, logout } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      onClose?.();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const inputClass =
    'w-full p-3 rounded text-slate-900 bg-white mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500';
  const primaryButton =
    'w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-xl font-bold mb-4';

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-2xl p-8 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Anmeldung</h2>
          {onClose && (
            <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl" aria-label="Schließen">
              ×
            </button>
          )}
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 text-sm rounded-lg p-3 mb-4">
            {error}
          </div>
        )}

        {showRegister ? (
          <div>
            <h3 className="text-white mb-4">Neues Konto erstellen</h3>
            <input
              placeholder="E-Mail"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputClass}
            />
            <input
              placeholder="Passwort"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={inputClass}
            />
            <button
              disabled={busy || !email || !password}
              onClick={() => run(() => register(email, password))}
              className={primaryButton}
            >
              {busy ? 'Erstelle Konto…' : 'Konto erstellen'}
            </button>
            <button
              onClick={() => setShowRegister(false)}
              className="w-full bg-slate-600 hover:bg-slate-500 text-white py-3 rounded-xl font-bold"
            >
              Abbrechen
            </button>
          </div>
        ) : (
          <div>
            <h3 className="text-white mb-4">Bereits ein Konto?</h3>
            <input
              placeholder="E-Mail"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={inputClass}
            />
            <input
              placeholder="Passwort"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={inputClass}
            />
            <button
              disabled={busy || !email || !password}
              onClick={() => run(() => login(email, password))}
              className={primaryButton}
            >
              {busy ? 'Melde an…' : 'Einloggen'}
            </button>
            <button
              disabled={busy}
              onClick={() => run(loginWithGoogle)}
              className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white py-3 rounded-xl font-bold mb-4"
            >
              Mit Google einloggen
            </button>
            <button
              onClick={() => setShowRegister(true)}
              className="w-full text-slate-400 underline cursor-pointer mb-4"
            >
              Neues Konto erstellen
            </button>
            <button
              onClick={() => run(logout)}
              className="w-full text-slate-400 text-sm underline cursor-pointer"
            >
              Abmelden
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
