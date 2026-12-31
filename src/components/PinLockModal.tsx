import React, { useEffect, useState } from 'react';
import { Delete, LogOut, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppLogo } from './AppLogo';

interface PinLockModalProps {
  mode: 'unlock' | 'setup';
  onClose?: () => void;
  onSuccess?: () => void;
}

export const PinLockModal: React.FC<PinLockModalProps> = ({ mode, onClose, onSuccess }) => {
  const { t, verifyPin, setPin, unlockApp, signOut, currentAccount } = useApp();
  const [digits, setDigits] = useState('');
  const [firstPin, setFirstPin] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const heading =
    mode === 'unlock'
      ? t.pin.enterPin
      : firstPin === null
      ? t.pin.setPin
      : t.pin.confirmPin;

  const handleDigit = (d: string) => {
    if (busy || digits.length >= 4) return;
    setError('');
    setDigits((prev) => prev + d);
  };

  const handleBackspace = () => {
    if (busy) return;
    setError('');
    setDigits((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    if (digits.length !== 4) return;
    let cancelled = false;
    const run = async () => {
      setBusy(true);
      if (mode === 'unlock') {
        const ok = await verifyPin(digits);
        if (cancelled) return;
        if (ok) {
          unlockApp();
          onSuccess?.();
        } else {
          setError(t.pin.wrongPin);
          setDigits('');
        }
      } else {
        if (firstPin === null) {
          setFirstPin(digits);
          setDigits('');
        } else if (firstPin === digits) {
          await setPin(digits);
          if (cancelled) return;
          onSuccess?.();
          onClose?.();
        } else {
          setError(t.pin.pinMismatch);
          setFirstPin(null);
          setDigits('');
        }
      }
      setBusy(false);
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [digits, firstPin, mode, onClose, onSuccess, setPin, t.pin.pinMismatch, t.pin.wrongPin, unlockApp, verifyPin]);

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
        mode === 'unlock'
          ? 'bg-[#F6F9F7] dark:bg-[#0B1210]'
          : 'bg-black/55 backdrop-blur-sm'
      }`}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xs rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-xl dark:border-[#1F2F28] dark:bg-[#121C18]">
        {mode === 'setup' && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label={t.common.close}
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="flex justify-center">
          <AppLogo size="xl" />
        </div>

        <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">{heading}</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {mode === 'unlock'
            ? currentAccount?.name || t.pin.enterDigitsHint
            : t.pin.setupPinTitle}
        </p>

        {/* PIN Dots */}
        <div className="mt-6 flex items-center justify-center gap-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-3.5 w-3.5 rounded-full border-2 transition-all duration-150 ${
                idx < digits.length
                  ? 'scale-110 border-emerald-600 bg-emerald-600 dark:border-emerald-400 dark:bg-emerald-400'
                  : 'border-slate-300 bg-transparent dark:border-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="mt-3 min-h-[18px] text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </div>

        {/* Numeric Keypad */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {keys.map((k, idx) => {
            if (k === '') return <div key={`empty-${idx}`} />;
            if (k === 'del') {
              return (
                <button
                  key="del"
                  type="button"
                  onClick={handleBackspace}
                  className="flex h-14 items-center justify-center rounded-2xl text-slate-600 transition-colors hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-[#192620]"
                  aria-label="Backspace"
                >
                  <Delete className="h-5 w-5" />
                </button>
              );
            }
            return (
              <button
                key={k}
                type="button"
                onClick={() => handleDigit(k)}
                className="flex h-14 items-center justify-center rounded-2xl bg-slate-50 text-xl font-semibold text-slate-900 tabular-nums transition-colors hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 dark:bg-[#192620] dark:text-slate-100 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
              >
                {k}
              </button>
            );
          })}
        </div>

        {mode === 'unlock' && (
          <button
            type="button"
            onClick={signOut}
            className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.pin.useSignOut}</span>
          </button>
        )}
      </div>
    </div>
  );
};
