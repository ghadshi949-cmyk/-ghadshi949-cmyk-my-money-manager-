import React, { useState } from 'react';
import { Eye, EyeOff, Moon, Sun, ShieldCheck, ArrowRight, UserCheck, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Language } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { AppLogo } from './AppLogo';

export const AuthScreen: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    theme,
    setTheme,
    signIn,
    signUp,
    continueAsGuest,
    accounts,
    selectSavedAccount,
  } = useApp();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'signup') {
        if (password !== confirmPassword) {
          setError(t.auth.errorPasswordMismatch);
          setBusy(false);
          return;
        }
        const err = await signUp(name, email, password);
        if (err) setError(err);
      } else {
        const err = await signIn(email, password);
        if (err) setError(err);
      }
    } finally {
      setBusy(false);
    }
  };

  const langs: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'mr', label: 'मराठी' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F9F7] dark:bg-[#0B1210] flex flex-col">
      {/* Top utility bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <AppLogo size="md" />
          <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            {t.appName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1 dark:border-[#1F2F28] dark:bg-[#121C18]">
            {langs.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                className={`min-h-[32px] rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  language === l.code
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#121C18] dark:text-slate-300 dark:hover:bg-[#192620]"
            aria-label={theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 pb-10 pt-2 sm:px-6">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Brand Storytelling Side */}
          <div className="lg:col-span-6 lg:pr-8">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {t.tagline}
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12] dark:text-white">
              {t.auth.welcomeTitle}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.auth.welcomeSubtitle}
            </p>

            {/* Clean feature summary list */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.dashboard.totalIncome} · {t.dashboard.totalExpenses}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.dashboard.cashflowChartSub}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.budgets.tabBudgets} · {t.budgets.tabReminders}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.budgets.budgetAlertsDesc}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  PDF & Excel {t.nav.reports}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.reports.weekly} · {t.reports.monthly} · {t.reports.yearly}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  मराठी · हिन्दी · English
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.appLockPin}
                </p>
              </div>
            </div>
          </div>

          {/* Auth Card */}
          <div className="lg:col-span-6 lg:max-w-md lg:justify-self-end w-full">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-[#1F2F28] dark:bg-[#121C18]">
              {/* Mode Segmented Toggle */}
              <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-[#0B1210]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError('');
                  }}
                  className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    mode === 'signin'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-[#192620] dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {t.auth.signIn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    mode === 'signup'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-[#192620] dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {t.auth.createAccount}
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t.auth.name}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.auth.namePlaceholder}
                      required
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t.auth.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.auth.emailPlaceholder}
                    required
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t.auth.password}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.auth.passwordPlaceholder}
                      required
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-3.5 pr-11 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t.auth.confirmPassword}
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t.auth.passwordPlaceholder}
                      required
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
                    />
                  </div>
                )}

                {error && (
                  <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60"
                >
                  <span>{busy ? t.common.loading : mode === 'signin' ? t.auth.signIn : t.auth.createAccount}</span>
                  {!busy && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>

              {/* Quick guest / local device option */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200 dark:bg-[#1F2F28]" />
                <span className="text-xs text-slate-400">or</span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-[#1F2F28]" />
              </div>

              <button
                type="button"
                onClick={() => continueAsGuest()}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-100 dark:hover:bg-[#21312A]"
              >
                <Wallet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.auth.continueGuest}</span>
              </button>
              <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                {t.auth.guestNote}
              </p>

              <div className="mt-4 flex justify-center">
                <PWAInstallButton variant="compact" />
              </div>

              {/* Saved local guest/profile quick switcher */}
              {accounts.some((a) => a.isGuest) && (
                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-[#1F2F28]">
                  <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.auth.existingAccounts}
                  </p>
                  <div className="space-y-1.5">
                    {accounts
                      .filter((a) => a.isGuest)
                      .map((acc) => (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => selectSavedAccount(acc.id)}
                          className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-left text-sm transition-colors hover:border-emerald-500/40 hover:bg-emerald-50/40 dark:border-[#1F2F28] dark:hover:bg-emerald-950/30"
                        >
                          <span className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-100">
                            <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            {acc.name}
                          </span>
                          <span className="text-xs text-slate-400">{t.settings.localGuest}</span>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500 dark:bg-[#0B1210] dark:text-slate-400">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{t.auth.localStorageNotice}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
