import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  Bell,
  X,
  Settings,
  Wallet,
  Sparkles,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { isSameDay, isSameMonth, subDays, subMonths, format } from 'date-fns';
import type { AppTab, Transaction, TransactionType } from '../types';
import { useApp } from '../context/AppContext';
import { CATEGORY_MAP, EXPENSE_CATEGORIES } from '../constants/categories';
import {
  formatCompactCurrency,
  formatCurrency,
  formatDateGroupLabel,
  formatMonthShort,
  formatTimeShort,
  safeParseDate,
} from '../utils/format';
import { ConfirmDialog } from './ConfirmDialog';

interface DashboardViewProps {
  onOpenAdd: (defaultType: TransactionType) => void;
  onEditTransaction: (tx: Transaction) => void;
  onNavigate: (tab: AppTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenAdd,
  onEditTransaction,
  onNavigate,
}) => {
  const {
    t,
    theme,
    language,
    currentAccount,
    bundle,
    summary,
    alerts,
    dismissedAlertIds,
    dismissAlert,
    deleteTransaction,
    loadSampleData,
  } = useApp();

  const [deletingTx, setDeletingTx] = useState<Transaction | null>(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? t.dashboard.greetingMorning
      : hour < 17
      ? t.dashboard.greetingAfternoon
      : t.dashboard.greetingEvening;

  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#1F2F28' : '#E5EBE8';
  const axisTickColor = isDark ? '#8FA39A' : '#64748B';
  const tooltipBg = isDark ? '#15221D' : '#FFFFFF';
  const tooltipBorder = isDark ? '#243830' : '#E2E8E5';

  // 6-Month Cashflow Data
  const sixMonthData = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const m = subMonths(now, 5 - i);
      let income = 0;
      let expense = 0;
      for (const tx of bundle.transactions) {
        const d = safeParseDate(tx.dateTime);
        if (isSameMonth(d, m)) {
          if (tx.type === 'income') income += tx.amount;
          else expense += tx.amount;
        }
      }
      return {
        name: formatMonthShort(m, language),
        income,
        expense,
      };
    });
  }, [bundle.transactions, language]);

  // Current Month Category Donut Data
  const categoryChartData = useMemo(() => {
    return EXPENSE_CATEGORIES.map((cat) => ({
      id: cat.id,
      name: t.categories[cat.id],
      value: summary.monthlyCategorySpend[cat.id as keyof typeof summary.monthlyCategorySpend] || 0,
      color: cat.color,
    }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [summary.monthlyCategorySpend, t.categories]);

  // Last 14 Days Daily Spending Trend
  const dailyTrendData = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const day = subDays(now, 13 - i);
      let spent = 0;
      for (const tx of bundle.transactions) {
        if (tx.type === 'expense' && isSameDay(safeParseDate(tx.dateTime), day)) {
          spent += tx.amount;
        }
      }
      return {
        label: format(day, 'dd'),
        fullDate: format(day, 'dd MMM'),
        spent,
      };
    });
  }, [bundle.transactions]);

  const recentTransactions = useMemo(() => {
    return [...bundle.transactions]
      .sort((a, b) => safeParseDate(b.dateTime).getTime() - safeParseDate(a.dateTime).getTime())
      .slice(0, 6);
  }, [bundle.transactions]);

  const visibleAlerts = alerts.filter((a) => !dismissedAlertIds.includes(a.id)).slice(0, 3);
  const monthlyBudget = bundle.budgets.monthlyLimit;
  const monthlyPct = monthlyBudget > 0 ? (summary.monthlyExpenses / monthlyBudget) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Page Greeting Row */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {t.tagline}
          </p>
          <h2 className="mt-0.5 truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {greeting}, {currentAccount?.name?.split(' ')[0] || 'Friend'}
          </h2>
        </div>

        {/* Mobile settings trigger + Desktop quick actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenAdd('income')}
            className="hidden sm:inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#121C18] dark:text-slate-100 dark:hover:bg-[#192620] whitespace-nowrap"
          >
            <ArrowDownLeft className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>{t.dashboard.addIncome}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenAdd('expense')}
            className="hidden sm:inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>{t.dashboard.addExpense}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#121C18] dark:text-slate-300 lg:hidden"
            aria-label={t.nav.settings}
          >
            <Settings className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      {/* Active Alerts & Reminders */}
      {visibleAlerts.length > 0 && (
        <div className="space-y-2.5">
          {visibleAlerts.map((alert) => {
            const isDanger = alert.severity === 'danger';
            const isInfo = alert.severity === 'info';
            return (
              <div
                key={alert.id}
                className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 ${
                  isDanger
                    ? 'border-red-200 bg-red-50/80 text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200'
                    : isInfo
                    ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                }`}
              >
                <div className="flex items-start gap-3">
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
                    <p className="text-sm font-semibold">{alert.title}</p>
                    <p className="mt-0.5 text-xs opacity-90">{alert.message}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {isInfo && (
                    <button
                      type="button"
                      onClick={() => onOpenAdd('expense')}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
                    >
                      {t.budgets.logNow}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismissAlert(alert.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg opacity-60 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
                    aria-label={t.common.close}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Hero Available Balance Card (Focal Anchor) */}
      <section className="rounded-3xl bg-[#0D3B2E] p-6 text-white shadow-sm sm:p-7 dark:bg-[#11382C] dark:border dark:border-emerald-800/40">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-200">{t.dashboard.availableBalance}</p>
            <p className="mt-1.5 text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
              {formatCurrency(summary.availableBalance)}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                  <ArrowDownLeft className="h-4 w-4 text-emerald-300" />
                </div>
                <div>
                  <p className="text-xs text-emerald-200/80">{t.dashboard.totalIncome}</p>
                  <p className="text-base font-semibold tabular-nums">
                    {formatCurrency(summary.totalIncome)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                  <ArrowUpRight className="h-4 w-4 text-rose-300" />
                </div>
                <div>
                  <p className="text-xs text-emerald-200/80">{t.dashboard.totalExpenses}</p>
                  <p className="text-base font-semibold tabular-nums">
                    {formatCurrency(summary.totalExpenses)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Quick Add Buttons inside Hero */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => onOpenAdd('expense')}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-[#0D3B2E] active:scale-[0.98]"
            >
              <ArrowUpRight className="h-4 w-4 text-red-600" />
              <span>{t.dashboard.addExpense}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAdd('income')}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-500/25 px-3 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 active:scale-[0.98]"
            >
              <ArrowDownLeft className="h-4 w-4 text-emerald-200" />
              <span>{t.dashboard.addIncome}</span>
            </button>
          </div>

          {/* Monthly Budget Mini-Tracker inside hero on desktop */}
          {monthlyBudget > 0 && (
            <div className="w-full rounded-2xl bg-white/10 p-4 lg:max-w-xs">
              <div className="flex items-center justify-between text-xs font-medium text-emerald-100">
                <span>{t.dashboard.monthlyBudgetStatus}</span>
                <span className="tabular-nums font-semibold">
                  {Math.round(monthlyPct)}% {t.dashboard.ofBudgetUsed}
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    monthlyPct >= 100
                      ? 'bg-rose-400'
                      : monthlyPct >= 80
                      ? 'bg-amber-300'
                      : 'bg-emerald-300'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, monthlyPct))}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-emerald-200/90 tabular-nums">
                <span>
                  {formatCurrency(summary.monthlyExpenses)} / {formatCurrency(monthlyBudget)}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('budgets')}
                  className="font-semibold text-white underline underline-offset-2"
                >
                  {t.common.edit}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4-Column KPI Row */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.todaysExpenses}
          </p>
          <p className="mt-2 text-xl font-bold tabular-nums text-slate-900 sm:text-2xl dark:text-white">
            {formatCurrency(summary.todayExpenses)}
          </p>
          {bundle.budgets.dailyLimit > 0 && (
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {t.common.limit}: {formatCurrency(bundle.budgets.dailyLimit)}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.monthlyExpenses}
          </p>
          <p className="mt-2 text-xl font-bold tabular-nums text-slate-900 sm:text-2xl dark:text-white">
            {formatCurrency(summary.monthlyExpenses)}
          </p>
          {bundle.budgets.monthlyLimit > 0 && (
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {t.common.limit}: {formatCurrency(bundle.budgets.monthlyLimit)}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.totalSavings}
          </p>
          <p className="mt-2 text-xl font-bold tabular-nums text-emerald-700 sm:text-2xl dark:text-emerald-400">
            {formatCurrency(summary.totalSavings)}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {t.common.income} - {t.common.expense}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.dashboard.savingsRate}
          </p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <p className="text-xl font-bold tabular-nums text-slate-900 sm:text-2xl dark:text-white">
              {summary.savingsRate.toFixed(1)}%
            </p>
            <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {bundle.transactions.length} {t.common.transactions.toLowerCase()}
          </p>
        </div>
      </section>

      {/* Empty State OR Charts + Recent */}
      {bundle.transactions.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12 dark:border-[#243830] dark:bg-[#121C18]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
            <Wallet className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            {t.dashboard.emptyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.dashboard.emptyDesc}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAdd('income')}
              className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-100"
            >
              <ArrowDownLeft className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t.dashboard.addIncome}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAdd('expense')}
              className="flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              <span>{t.dashboard.addExpense}</span>
            </button>
            <button
              type="button"
              onClick={loadSampleData}
              className="flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t.common.loadSample}</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Charts Grid */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* 6-Month Cashflow Bar Chart */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-7">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {t.dashboard.cashflowChartTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {t.dashboard.cashflowChartSub}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                    {t.common.income}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
                    {t.common.expense}
                  </span>
                </div>
              </div>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sixMonthData} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: axisTickColor, fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: axisTickColor, fontSize: 11 }}
                      tickFormatter={(v) => formatCompactCurrency(Number(v))}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: tooltipBg,
                        borderColor: tooltipBorder,
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                      formatter={(value) => formatCurrency(Number(value))}
                    />
                    <Bar dataKey="income" name={t.common.income} fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={26} />
                    <Bar dataKey="expense" name={t.common.expense} fill="#F43F5E" radius={[6, 6, 0, 0]} maxBarSize={26} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Donut Chart */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.dashboard.categoryBreakdownTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.dashboard.categoryBreakdownSub}
                </p>
              </div>

              {categoryChartData.length === 0 ? (
                <div className="flex h-64 items-center justify-center text-sm text-slate-400">
                  {t.dashboard.noExpensesYet}
                </div>
              ) : (
                <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
                  <div className="h-48 w-48 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryChartData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={52}
                          outerRadius={82}
                          paddingAngle={2}
                          stroke="none"
                        >
                          {categoryChartData.map((entry) => (
                            <Cell key={entry.id} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: tooltipBg,
                            borderColor: tooltipBorder,
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                          formatter={(value) => formatCurrency(Number(value))}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="w-full flex-1 space-y-2">
                    {categoryChartData.slice(0, 5).map((item) => {
                      const pct =
                        summary.monthlyExpenses > 0
                          ? (item.value / summary.monthlyExpenses) * 100
                          : 0;
                      return (
                        <div key={item.id} className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex min-w-0 items-center gap-2 text-slate-700 dark:text-slate-200">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="truncate">{item.name}</span>
                          </span>
                          <span className="shrink-0 font-semibold tabular-nums text-slate-900 dark:text-white">
                            {formatCurrency(item.value)}{' '}
                            <span className="font-normal text-slate-400">({Math.round(pct)}%)</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Daily Trend + Recent Transactions */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* 14-Day Daily Spending Area Chart */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.dashboard.dailyTrendTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.dashboard.dailyTrendSub}
                </p>
              </div>
              <div className="mt-5 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dailyTrendData} margin={{ top: 6, right: 6, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="dailySpendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                    <XAxis
                      dataKey="label"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: axisTickColor, fontSize: 11 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: axisTickColor, fontSize: 11 }}
                      tickFormatter={(v) => formatCompactCurrency(Number(v))}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: tooltipBg,
                        borderColor: tooltipBorder,
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                      labelFormatter={(_, payload) => payload?.[0]?.payload?.fullDate || ''}
                      formatter={(value) => [formatCurrency(Number(value)), t.common.expense]}
                    />
                    <Area
                      type="monotone"
                      dataKey="spent"
                      stroke="#059669"
                      strokeWidth={2.2}
                      fillOpacity={1}
                      fill="url(#dailySpendFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.dashboard.recentTransactions}
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  <span>{t.common.viewAll}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 divide-y divide-slate-100 dark:divide-[#1F2F28]">
                {recentTransactions.map((tx) => {
                  const meta = CATEGORY_MAP[tx.category];
                  const Icon = meta?.icon || Wallet;
                  const isIncome = tx.type === 'income';
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: `${meta?.color || '#64748B'}1A`,
                            color: meta?.color || '#64748B',
                          }}
                        >
                          <Icon className="h-[18px] w-[18px]" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {tx.notes || t.categories[tx.category]}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {t.categories[tx.category]} ·{' '}
                            {formatDateGroupLabel(
                              tx.dateTime,
                              language,
                              t.common.today,
                              t.common.yesterday
                            )}{' '}
                            · {formatTimeShort(tx.dateTime)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`text-sm font-bold tabular-nums ${
                            isIncome
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {isIncome ? '+' : '-'}
                          {formatCurrency(tx.amount)}
                        </span>
                        <div className="hidden items-center gap-0.5 sm:flex">
                          <button
                            type="button"
                            onClick={() => onEditTransaction(tx)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#192620] dark:hover:text-slate-200"
                            aria-label={t.common.edit}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingTx(tx)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                            aria-label={t.common.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      <ConfirmDialog
        open={Boolean(deletingTx)}
        title={t.txModal.deleteConfirmTitle}
        message={t.txModal.deleteConfirmMsg}
        confirmLabel={t.common.delete}
        cancelLabel={t.common.cancel}
        onConfirm={() => {
          if (deletingTx) deleteTransaction(deletingTx.id);
          setDeletingTx(null);
        }}
        onCancel={() => setDeletingTx(null)}
      />
    </div>
  );
};
