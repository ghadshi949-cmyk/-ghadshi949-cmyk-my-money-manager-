import React, { useState } from 'react';
import {
  Bell,
  Target,
  AlertTriangle,
  CheckCircle2,
  Pencil,
  Check,
  X,
  Send,
} from 'lucide-react';
import type { ExpenseCategory } from '../types';
import { EXPENSE_CATEGORIES } from '../constants/categories';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/format';

export const BudgetsView: React.FC = () => {
  const {
    t,
    bundle,
    summary,
    alerts,
    updateBudgets,
    updateReminders,
    sendBrowserNotification,
    showToast,
  } = useApp();

  const [subTab, setSubTab] = useState<'budgets' | 'reminders'>('budgets');
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [draftValue, setDraftValue] = useState('');

  // Reminder form state
  const [dailyEnabled, setDailyEnabled] = useState(bundle.reminders.dailyReminderEnabled);
  const [reminderTime, setReminderTime] = useState(bundle.reminders.dailyReminderTime);
  const [reminderMessage, setReminderMessage] = useState(bundle.reminders.dailyReminderMessage);
  const [alertsEnabled, setAlertsEnabled] = useState(bundle.reminders.budgetAlertsEnabled);
  const [threshold, setThreshold] = useState(bundle.reminders.alertThresholdPercent);

  const notifPermission =
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'denied';

  const startEdit = (key: string, current: number) => {
    setEditingKey(key);
    setDraftValue(current > 0 ? String(current) : '');
  };

  const saveOverall = (field: 'dailyLimit' | 'weeklyLimit' | 'monthlyLimit') => {
    const val = Math.max(0, parseFloat(draftValue) || 0);
    updateBudgets({ ...bundle.budgets, [field]: val });
    setEditingKey(null);
  };

  const saveCategory = (catId: ExpenseCategory) => {
    const val = Math.max(0, parseFloat(draftValue) || 0);
    const nextLimits = { ...bundle.budgets.categoryLimits };
    if (val <= 0) delete nextLimits[catId];
    else nextLimits[catId] = val;
    updateBudgets({ ...bundle.budgets, categoryLimits: nextLimits });
    setEditingKey(null);
  };

  const handleSaveReminders = (e: React.FormEvent) => {
    e.preventDefault();
    updateReminders({
      dailyReminderEnabled: dailyEnabled,
      dailyReminderTime: reminderTime || '20:30',
      dailyReminderMessage: reminderMessage.trim().slice(0, 200),
      budgetAlertsEnabled: alertsEnabled,
      alertThresholdPercent: Math.min(100, Math.max(10, Number(threshold) || 80)),
    });
  };

  const handleTestReminder = async () => {
    const body = reminderMessage.trim() || t.budgets.reminderDefaultMsg;
    const sent = await sendBrowserNotification(t.appName, body);
    if (!sent) {
      showToast(body, 'info');
    } else {
      showToast(t.budgets.browserPermGranted, 'success');
    }
  };

  const renderProgressMeta = (spent: number, limit: number) => {
    if (limit <= 0) {
      return {
        pct: 0,
        status: t.common.notSet,
        barClass: 'bg-slate-300 dark:bg-slate-700',
        textClass: 'text-slate-400 dark:text-slate-500',
      };
    }
    const pct = (spent / limit) * 100;
    const warnThreshold = bundle.reminders.alertThresholdPercent || 80;
    if (pct >= 100) {
      return {
        pct,
        status: t.common.exceeded,
        barClass: 'bg-red-500',
        textClass: 'text-red-600 dark:text-red-400',
      };
    }
    if (pct >= warnThreshold) {
      return {
        pct,
        status: t.common.nearLimit,
        barClass: 'bg-amber-500',
        textClass: 'text-amber-700 dark:text-amber-400',
      };
    }
    return {
      pct,
      status: t.common.onTrack,
      barClass: 'bg-emerald-500',
      textClass: 'text-emerald-700 dark:text-emerald-400',
    };
  };

  const overallCards: {
    key: 'dailyLimit' | 'weeklyLimit' | 'monthlyLimit';
    label: string;
    spent: number;
    limit: number;
  }[] = [
    { key: 'dailyLimit', label: t.budgets.dailyBudget, spent: summary.todayExpenses, limit: bundle.budgets.dailyLimit },
    { key: 'weeklyLimit', label: t.budgets.weeklyBudget, spent: summary.weeklyExpenses, limit: bundle.budgets.weeklyLimit },
    { key: 'monthlyLimit', label: t.budgets.monthlyBudget, spent: summary.monthlyExpenses, limit: bundle.budgets.monthlyLimit },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Segmented Tabs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.budgets.title}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {t.budgets.subtitle}
          </p>
        </div>

        <div className="grid w-full grid-cols-2 rounded-xl bg-slate-200/70 p-1 sm:w-auto sm:min-w-[240px] dark:bg-[#121C18]">
          <button
            type="button"
            onClick={() => setSubTab('budgets')}
            className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
              subTab === 'budgets'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-[#1F2F28] dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            <span>{t.budgets.tabBudgets}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('reminders')}
            className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
              subTab === 'reminders'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-[#1F2F28] dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Bell className="h-3.5 w-3.5" />
            <span>{t.budgets.tabReminders}</span>
            {alerts.length > 0 && (
              <span className="ml-0.5 text-[11px] font-bold tabular-nums text-amber-600 dark:text-amber-400">
                ({alerts.length})
              </span>
            )}
          </button>
        </div>
      </div>

      {subTab === 'budgets' ? (
        <>
          {/* Overall Daily / Weekly / Monthly Budgets */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.budgets.overallTitle}
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {overallCards.map((item) => {
                const meta = renderProgressMeta(item.spent, item.limit);
                const isEditing = editingKey === item.key;
                const diff = item.limit - item.spent;
                return (
                  <div
                    key={item.key}
                    className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-[#1F2F28] dark:bg-[#121C18]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {item.label}
                        </p>
                        <p className={`mt-0.5 text-xs font-medium ${meta.textClass}`}>
                          {meta.status}
                        </p>
                      </div>
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => startEdit(item.key, item.limit)}
                          className="flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>{t.budgets.editLimit}</span>
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="mt-4 flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          step="100"
                          autoFocus
                          value={draftValue}
                          onChange={(e) => setDraftValue(e.target.value)}
                          placeholder="0"
                          className="h-10 w-full rounded-xl border border-emerald-500 bg-slate-50 px-3 text-sm font-bold tabular-nums text-slate-900 focus:outline-none dark:bg-[#0B1210] dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => saveOverall(item.key)}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                          aria-label={t.common.save}
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingKey(null)}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-[#1F2F28]"
                          aria-label={t.common.cancel}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="mt-4 flex items-baseline justify-between gap-2 tabular-nums">
                          <span className="text-2xl font-bold text-slate-900 dark:text-white">
                            {formatCurrency(item.spent)}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {item.limit > 0
                              ? `${t.budgets.spentOf} ${formatCurrency(item.limit)}`
                              : t.budgets.setBudgetPrompt}
                          </span>
                        </div>
                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#1F2F28]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
                            style={{ width: `${Math.min(100, Math.max(0, meta.pct))}%` }}
                          />
                        </div>
                        {item.limit > 0 && (
                          <p className="mt-2 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            {diff >= 0
                              ? `${formatCurrency(diff)} ${t.budgets.leftToSpend}`
                              : `${t.budgets.overBy} ${formatCurrency(Math.abs(diff))}`}
                            {' · '}
                            {Math.round(meta.pct)}%
                          </p>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Category-wise Spending Limits */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.budgets.categoryBudgetsTitle}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {t.budgets.categoryBudgetsSub}
              </p>
            </div>

            <div className="mt-5 divide-y divide-slate-100 dark:divide-[#1F2F28]">
              {EXPENSE_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const catId = cat.id as ExpenseCategory;
                const spent = summary.monthlyCategorySpend[catId] || 0;
                const limit = bundle.budgets.categoryLimits[catId] || 0;
                const meta = renderProgressMeta(spent, limit);
                const isEditing = editingKey === `cat_${catId}`;
                const remaining = limit - spent;

                return (
                  <div key={catId} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: `${cat.color}1A`, color: cat.color }}
                        >
                          <Icon className="h-[18px] w-[18px]" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {t.categories[catId]}
                          </p>
                          <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            {t.common.spent}: {formatCurrency(spent)}
                            {limit > 0 && (
                              <>
                                {' · '}
                                {remaining >= 0
                                  ? `${t.common.remaining}: ${formatCurrency(remaining)}`
                                  : `${t.budgets.overBy}: ${formatCurrency(Math.abs(remaining))}`}
                              </>
                            )}
                          </p>
                        </div>
                      </div>

                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            step="100"
                            autoFocus
                            value={draftValue}
                            onChange={(e) => setDraftValue(e.target.value)}
                            placeholder="0"
                            className="h-9 w-28 rounded-lg border border-emerald-500 bg-slate-50 px-2.5 text-sm font-semibold tabular-nums text-slate-900 focus:outline-none dark:bg-[#0B1210] dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => saveCategory(catId)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                            aria-label={t.common.save}
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingKey(null)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 dark:border-[#1F2F28]"
                            aria-label={t.common.cancel}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                              {limit > 0 ? formatCurrency(limit) : '—'}
                            </p>
                            <p className={`text-[11px] font-medium ${meta.textClass}`}>
                              {meta.status}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => startEdit(`cat_${catId}`, limit)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-emerald-700 dark:hover:bg-[#192620] dark:hover:text-emerald-400"
                            aria-label={t.budgets.editLimit}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {limit > 0 && (
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#1F2F28]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
                          style={{ width: `${Math.min(100, Math.max(0, meta.pct))}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Reminder Configuration Form */}
          <form
            onSubmit={handleSaveReminders}
            className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-7"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.budgets.remindersTitle}
            </h3>

            {/* Daily Expense Reminder Toggle */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-[#1F2F28]">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.budgets.dailyReminder}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.budgets.dailyReminderDesc}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dailyEnabled}
                onClick={() => setDailyEnabled((v) => !v)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                  dailyEnabled ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    dailyEnabled ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>

            {dailyEnabled && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.budgets.reminderTime}
                  </label>
                  <input
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm tabular-nums text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.budgets.reminderMessage}
                  </label>
                  <input
                    type="text"
                    maxLength={200}
                    value={reminderMessage}
                    onChange={(e) => setReminderMessage(e.target.value)}
                    placeholder={t.budgets.reminderDefaultMsg}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
                  />
                </div>
              </div>
            )}

            {/* Budget Exceed Alerts Toggle */}
            <div className="flex items-start justify-between gap-4 border-t border-slate-100 pt-5 dark:border-[#1F2F28]">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {t.budgets.budgetAlerts}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.budgets.budgetAlertsDesc}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={alertsEnabled}
                onClick={() => setAlertsEnabled((v) => !v)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                  alertsEnabled ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    alertsEnabled ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>

            {alertsEnabled && (
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>{t.budgets.alertThreshold}</span>
                  <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
                    {threshold}%
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  step={5}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {t.common.save}
              </button>
              <button
                type="button"
                onClick={handleTestReminder}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-200"
              >
                <Send className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.budgets.testReminder}</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {notifPermission === 'granted'
                ? t.budgets.browserPermGranted
                : t.budgets.browserPermHint}
            </p>
          </form>

          {/* Active Alerts Panel */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.budgets.activeAlerts}
            </h3>

            {alerts.length === 0 ? (
              <div className="mt-8 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {t.budgets.noActiveAlerts}
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {alerts.map((alert) => {
                  const isDanger = alert.severity === 'danger';
                  const isInfo = alert.severity === 'info';
                  return (
                    <div
                      key={alert.id}
                      className={`rounded-2xl border p-3.5 ${
                        isDanger
                          ? 'border-red-200 bg-red-50/70 dark:border-red-900/60 dark:bg-red-950/30'
                          : isInfo
                          ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
                          : 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {isInfo ? (
                          <Bell className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <AlertTriangle
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDanger
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {alert.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                            {alert.message}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
