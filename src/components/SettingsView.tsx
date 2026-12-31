import React, { useRef, useState } from 'react';
import {
  Globe,
  Moon,
  Sun,
  Lock,
  KeyRound,
  Download,
  Upload,
  Trash2,
  LogOut,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { BackupPayload, Language } from '../types';
import { useApp } from '../context/AppContext';
import { downloadJsonBackup, parseAndValidateBackup } from '../utils/export';
import { PWAInstallButton } from './PWAInstallButton';
import { PinLockModal } from './PinLockModal';
import { ConfirmDialog } from './ConfirmDialog';
import { AppLogo } from './AppLogo';

export const SettingsView: React.FC = () => {
  const {
    t,
    currentAccount,
    bundle,
    language,
    theme,
    setLanguage,
    setTheme,
    disablePin,
    lockApp,
    changePassword,
    signOut,
    restoreBackup,
    clearAllData,
    loadSampleData,
    showToast,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [pendingBackup, setPendingBackup] = useState<BackupPayload | null>(null);

  // Password change state
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwError, setPwError] = useState('');

  const handleExportBackup = () => {
    downloadJsonBackup(currentAccount?.name || 'Personal', bundle);
    showToast(t.settings.backupExported, 'success');
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseAndValidateBackup(String(reader.result || ''));
        setPendingBackup(parsed);
      } catch {
        showToast(t.settings.restoreError, 'error');
      }
    };
    reader.readAsText(file);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    const err = await changePassword(currentPassword, newPassword);
    if (err) {
      setPwError(err);
    } else {
      setCurrentPassword('');
      setNewPassword('');
      setShowPasswordForm(false);
    }
  };

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {t.settings.title}
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Account Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {t.settings.accountSection}
        </h3>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-lg font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              {(currentAccount?.name || 'U').slice(0, 1).toUpperCase()}
            </div>
            <div>
              <p className="text-base font-bold text-slate-900 dark:text-white">
                {currentAccount?.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {currentAccount?.isGuest ? t.settings.localGuest : currentAccount?.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:text-slate-200 dark:hover:bg-[#192620]"
          >
            <LogOut className="h-4 w-4" />
            <span>{t.settings.signOut}</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Language & Appearance */}
        <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.settings.appearanceSection}
            </h3>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.settings.language}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLanguage(l.code)}
                  className={`min-h-[48px] rounded-xl border px-3 py-2 text-center transition-colors ${
                    language === l.code
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#0F1814] dark:text-slate-300'
                  }`}
                >
                  <span className="block text-sm font-bold">{l.native}</span>
                  <span className="block text-[10px] opacity-70">{l.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 dark:border-[#1F2F28]">
            <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.settings.theme}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors ${
                  theme === 'light'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#0F1814] dark:text-slate-300'
                }`}
              >
                <Sun className="h-4 w-4" />
                <span>{t.settings.lightMode}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-colors ${
                  theme === 'dark'
                    ? 'border-emerald-500 bg-emerald-950/60 text-emerald-200'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#0F1814] dark:text-slate-300'
                }`}
              >
                <Moon className="h-4 w-4" />
                <span>{t.settings.darkMode}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.settings.securitySection}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[#1F2F28] dark:bg-[#0F1814]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Lock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {t.settings.appLockPin}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.appLockDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {currentAccount?.pin ? (
                  <>
                    <button
                      type="button"
                      onClick={lockApp}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      {t.pin.lockNow}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPinSetup(true)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-200"
                    >
                      {t.pin.changePin}
                    </button>
                    <button
                      type="button"
                      onClick={disablePin}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                      {t.pin.disablePin}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPinSetup(true)}
                    className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    {t.pin.setPin}
                  </button>
                )}
              </div>
            </div>
          </div>

          {!currentAccount?.isGuest && (
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[#1F2F28] dark:bg-[#0F1814]">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <KeyRound className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {t.settings.changePassword}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordForm((v) => !v);
                    setPwError('');
                  }}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400"
                >
                  {showPasswordForm ? t.common.cancel : t.common.edit}
                </button>
              </div>
              {showPasswordForm && (
                <form onSubmit={handlePasswordSubmit} className="mt-3 space-y-2.5">
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder={t.settings.currentPassword}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={t.settings.newPassword}
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
                  />
                  {pwError && <p className="text-xs text-red-600 dark:text-red-400">{pwError}</p>}
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    {t.common.save}
                  </button>
                </form>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Backup, Restore, Install & Reset */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.settings.dataSection}
          </h3>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {t.settings.storageNote}
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" />
              <span>{t.settings.exportBackup}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-100"
            >
              <Upload className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t.settings.importBackup}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileSelected}
              className="hidden"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-[#1F2F28]">
            <button
              type="button"
              onClick={loadSampleData}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.common.loadSample}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{t.settings.clearAllData}</span>
            </button>
          </div>
        </section>

        {/* Install App Card */}
        <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <div className="flex items-center gap-2.5">
            <Smartphone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.settings.installSection}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.settings.installDesc}
          </p>
          <PWAInstallButton variant="card" />
          <div className="flex items-center gap-3 border-t border-slate-100 pt-3.5 dark:border-[#1F2F28]">
            <AppLogo size="md" />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{t.appName}</p>
              <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                {t.tagline}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Restore Backup Preview Modal */}
      {pendingBackup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setPendingBackup(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-[#1F2F28] dark:bg-[#121C18]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.settings.restorePreviewTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              {pendingBackup.data.transactions.length} {t.settings.recordsFound}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {pendingBackup.accountName} · {pendingBackup.exportedAt.slice(0, 10)}
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  restoreBackup(pendingBackup, 'merge');
                  setPendingBackup(null);
                }}
                className="min-h-[44px] w-full rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {t.settings.restoreMerge}
              </button>
              <button
                type="button"
                onClick={() => {
                  restoreBackup(pendingBackup, 'replace');
                  setPendingBackup(null);
                }}
                className="min-h-[44px] w-full rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
              >
                {t.settings.restoreReplace}
              </button>
              <button
                type="button"
                onClick={() => setPendingBackup(null)}
                className="min-h-[40px] w-full rounded-xl text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400"
              >
                {t.common.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {showPinSetup && (
        <PinLockModal mode="setup" onClose={() => setShowPinSetup(false)} />
      )}

      <ConfirmDialog
        open={showClearConfirm}
        title={t.settings.clearConfirmTitle}
        message={t.settings.clearConfirmMsg}
        confirmLabel={t.common.confirm}
        cancelLabel={t.common.cancel}
        onConfirm={() => {
          clearAllData();
          setShowClearConfirm(false);
        }}
        onCancel={() => setShowClearConfirm(false)}
      />
    </div>
  );
};
