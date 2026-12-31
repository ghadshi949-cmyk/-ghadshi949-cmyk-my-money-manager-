import React from 'react';
import {
  Home,
  ReceiptText,
  Plus,
  Target,
  BarChart3,
  Settings,
  Moon,
  Sun,
  Lock,
  WifiOff,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react';
import type { AppTab, Language } from '../types';
import { useApp } from '../context/AppContext';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { PWAInstallButton } from './PWAInstallButton';
import { AppLogo } from './AppLogo';

interface LayoutProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onOpenAdd: (defaultType?: 'expense' | 'income') => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onTabChange,
  onOpenAdd,
  children,
}) => {
  const {
    t,
    theme,
    setTheme,
    language,
    setLanguage,
    currentAccount,
    lockApp,
    toasts,
    dismissToast,
    alerts,
    dismissedAlertIds,
  } = useApp();
  const isOnline = useOnlineStatus();

  const activeAlertCount = alerts.filter((a) => !dismissedAlertIds.includes(a.id)).length;

  const navItems: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: Home },
    { id: 'history', label: t.nav.history, icon: ReceiptText },
    { id: 'budgets', label: t.nav.budgets, icon: Target },
    { id: 'reports', label: t.nav.reports, icon: BarChart3 },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const langs: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'mr', label: 'मर' },
    { code: 'hi', label: 'हि' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F9F7] text-[#0F1F1A] dark:bg-[#0B1210] dark:text-[#EDF4F1] lg:flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white lg:dark:border-[#1F2F28] lg:dark:bg-[#101916] lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center gap-3 px-6 pt-6 pb-5">
          <AppLogo size="lg" />
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {t.appName}
            </h1>
            <p className="truncate text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Primary Add Entry Button */}
        <div className="px-4 pb-4">
          <button
            type="button"
            onClick={() => onOpenAdd('expense')}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 whitespace-nowrap"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>{t.dashboard.addExpense}</span>
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#16221D] dark:hover:text-slate-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-emerald-600 dark:text-emerald-400' : ''}`} />
                  <span>{item.label}</span>
                </span>
                {item.id === 'budgets' && activeAlertCount > 0 && (
                  <span className="text-xs font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                    {activeAlertCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Controls */}
        <div className="space-y-3 border-t border-slate-100 p-4 dark:border-[#1F2F28]">
          <PWAInstallButton variant="compact" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center rounded-lg bg-slate-100 p-0.5 dark:bg-[#0B1210]">
              {langs.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLanguage(l.code)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                    language === l.code
                      ? 'bg-white text-emerald-700 shadow-sm dark:bg-[#192620] dark:text-emerald-300'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              {currentAccount?.pin && (
                <button
                  type="button"
                  onClick={lockApp}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-[#192620] dark:hover:text-slate-100"
                  aria-label={t.pin.lockNow}
                  title={t.pin.lockNow}
                >
                  <Lock className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-[#192620] dark:hover:text-slate-100"
                aria-label={theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
                title={theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              {(currentAccount?.name || 'U').slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                {currentAccount?.name}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {currentAccount?.isGuest ? t.settings.localGuest : currentAccount?.email}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-1 flex-col">
        {/* Mobile Compact Sticky Top Header (52px) */}
        <header className="sticky top-0 z-30 flex h-[54px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md dark:border-[#1F2F28] dark:bg-[#101916]/95 lg:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <AppLogo size="sm" />
            <span className="truncate text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {t.appName}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => {
                const next: Language = language === 'en' ? 'mr' : language === 'mr' ? 'hi' : 'en';
                setLanguage(next);
              }}
              className="flex min-h-[36px] min-w-[40px] items-center justify-center rounded-lg px-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40 whitespace-nowrap"
              aria-label={t.settings.language}
            >
              {language === 'en' ? 'EN' : language === 'mr' ? 'मर' : 'हि'}
            </button>
            {currentAccount?.pin && (
              <button
                type="button"
                onClick={lockApp}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#192620]"
                aria-label={t.pin.lockNow}
              >
                <Lock className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#192620]"
              aria-label={theme === 'dark' ? t.settings.lightMode : t.settings.darkMode}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-7">
          {!isOnline && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-amber-300/60 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-200">
              <WifiOff className="h-4 w-4 shrink-0" />
              <span>{t.common.offlineBanner}</span>
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (~62px, thumb-friendly) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe dark:border-[#1F2F28] dark:bg-[#101916]/95 lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid h-[60px] grid-cols-5 items-center px-1">
          {[
            { id: 'dashboard' as AppTab, label: t.nav.dashboard, icon: Home },
            { id: 'history' as AppTab, label: t.nav.history, icon: ReceiptText },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
                  active
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="max-w-full truncate px-0.5 text-[10px] font-medium">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Center Prominent Add Button */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => onOpenAdd('expense')}
              aria-label={t.dashboard.addExpense}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md transition-transform active:scale-95 hover:bg-emerald-700"
            >
              <Plus className="h-6 w-6" />
            </button>
          </div>

          {[
            { id: 'budgets' as AppTab, label: t.nav.budgets, icon: Target },
            { id: 'reports' as AppTab, label: t.nav.reports, icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
                  active
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="max-w-full truncate px-0.5 text-[10px] font-medium">
                  {item.label}
                </span>
                {item.id === 'budgets' && activeAlertCount > 0 && (
                  <span className="absolute right-3 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-bold text-white tabular-nums">
                    {activeAlertCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div
          className="fixed bottom-20 left-4 right-4 z-50 flex flex-col gap-2 sm:left-auto sm:right-6 sm:w-80 lg:bottom-6"
          aria-live="polite"
        >
          {toasts.map((toast) => {
            const Icon =
              toast.type === 'success'
                ? CheckCircle2
                : toast.type === 'error'
                ? AlertCircle
                : toast.type === 'warning'
                ? AlertTriangle
                : Info;
            const colorCls =
              toast.type === 'success'
                ? 'border-emerald-200 bg-white text-emerald-800 dark:border-emerald-800/60 dark:bg-[#121C18] dark:text-emerald-300'
                : toast.type === 'error'
                ? 'border-red-200 bg-white text-red-700 dark:border-red-800/60 dark:bg-[#121C18] dark:text-red-300'
                : toast.type === 'warning'
                ? 'border-amber-200 bg-white text-amber-800 dark:border-amber-800/60 dark:bg-[#121C18] dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-800 dark:border-[#1F2F28] dark:bg-[#121C18] dark:text-slate-200';
            return (
              <div
                key={toast.id}
                className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-lg ${colorCls}`}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="flex-1 leading-snug">{toast.message}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label="Dismiss"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
