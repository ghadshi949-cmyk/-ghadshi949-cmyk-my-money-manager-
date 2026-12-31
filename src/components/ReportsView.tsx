import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  FileSpreadsheet,
  TrendingUp,
  Award,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subMonths,
} from 'date-fns';
import type { ExpenseCategory, ReportPeriod } from '../types';
import { CATEGORY_MAP } from '../constants/categories';
import { useApp } from '../context/AppContext';
import {
  formatCompactCurrency,
  formatCurrency,
  formatMonthLabel,
  formatMonthShort,
  safeParseDate,
} from '../utils/format';
import { exportReportToPDF, exportTransactionsToExcel } from '../utils/export';

export const ReportsView: React.FC = () => {
  const { t, theme, language, bundle, currentAccount, showToast } = useApp();
  const [period, setPeriod] = useState<ReportPeriod>('monthly');
  const [cursorDate, setCursorDate] = useState(() => new Date());

  const isDark = theme === 'dark';
  const gridStroke = isDark ? '#1F2F28' : '#E5EBE8';
  const axisTickColor = isDark ? '#8FA39A' : '#64748B';
  const tooltipBg = isDark ? '#15221D' : '#FFFFFF';
  const tooltipBorder = isDark ? '#243830' : '#E2E8E5';

  const shiftPeriod = (dir: -1 | 1) => {
    setCursorDate((prev) => {
      if (period === 'weekly') return addWeeks(prev, dir);
      if (period === 'yearly') return addYears(prev, dir);
      return addMonths(prev, dir);
    });
  };

  const { rangeStart, rangeEnd, periodLabel } = useMemo(() => {
    if (period === 'weekly') {
      const start = startOfWeek(cursorDate, { weekStartsOn: 1 });
      const end = endOfWeek(cursorDate, { weekStartsOn: 1 });
      return {
        rangeStart: start,
        rangeEnd: end,
        periodLabel: `${format(start, 'dd MMM')} – ${format(end, 'dd MMM yyyy')}`,
      };
    }
    if (period === 'yearly') {
      return {
        rangeStart: startOfYear(cursorDate),
        rangeEnd: endOfYear(cursorDate),
        periodLabel: String(cursorDate.getFullYear()),
      };
    }
    return {
      rangeStart: startOfMonth(cursorDate),
      rangeEnd: endOfMonth(cursorDate),
      periodLabel: formatMonthLabel(cursorDate.getFullYear(), cursorDate.getMonth(), language),
    };
  }, [period, cursorDate, language]);

  const periodTransactions = useMemo(() => {
    return bundle.transactions.filter((tx) => {
      const d = safeParseDate(tx.dateTime);
      return d >= rangeStart && d <= rangeEnd;
    });
  }, [bundle.transactions, rangeStart, rangeEnd]);

  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    const byCat: Record<string, { amount: number; count: number }> = {};

    for (const tx of periodTransactions) {
      if (tx.type === 'income') {
        income += tx.amount;
      } else {
        expense += tx.amount;
        if (!byCat[tx.category]) byCat[tx.category] = { amount: 0, count: 0 };
        byCat[tx.category].amount += tx.amount;
        byCat[tx.category].count += 1;
      }
    }

    const savings = income - expense;
    const savingsRate = income > 0 ? Math.max(0, (savings / income) * 100) : 0;

    const breakdown = Object.entries(byCat)
      .map(([cat, val]) => ({
        category: cat as ExpenseCategory,
        amount: val.amount,
        count: val.count,
        share: expense > 0 ? (val.amount / expense) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    return {
      income,
      expense,
      savings,
      savingsRate,
      breakdown,
      highest: breakdown[0] || null,
    };
  }, [periodTransactions]);

  // Month-to-Month comparison (always comparing cursor month vs previous month)
  const monthComparison = useMemo(() => {
    const prevMonthDate = subMonths(cursorDate, 1);
    let curInc = 0;
    let curExp = 0;
    let prevInc = 0;
    let prevExp = 0;

    for (const tx of bundle.transactions) {
      const d = safeParseDate(tx.dateTime);
      if (isSameMonth(d, cursorDate)) {
        if (tx.type === 'income') curInc += tx.amount;
        else curExp += tx.amount;
      } else if (isSameMonth(d, prevMonthDate)) {
        if (tx.type === 'income') prevInc += tx.amount;
        else prevExp += tx.amount;
      }
    }

    const deltaPct = (cur: number, prev: number) => {
      if (prev <= 0) return cur > 0 ? 100 : 0;
      return ((cur - prev) / prev) * 100;
    };

    return {
      prevLabel: formatMonthShort(prevMonthDate, language),
      curLabel: formatMonthShort(cursorDate, language),
      curInc,
      curExp,
      curSav: curInc - curExp,
      prevInc,
      prevExp,
      prevSav: prevInc - prevExp,
      incDelta: deltaPct(curInc, prevInc),
      expDelta: deltaPct(curExp, prevExp),
      chartData: [
        { metric: t.common.income, previous: prevInc, current: curInc },
        { metric: t.common.expense, previous: prevExp, current: curExp },
        { metric: t.common.savings, previous: Math.max(0, prevInc - prevExp), current: Math.max(0, curInc - curExp) },
      ],
    };
  }, [bundle.transactions, cursorDate, language, t]);

  // Trend chart data for selected period
  const trendData = useMemo(() => {
    if (period === 'weekly') {
      return Array.from({ length: 7 }, (_, i) => {
        const day = addDays(rangeStart, i);
        let income = 0;
        let expense = 0;
        for (const tx of periodTransactions) {
          if (isSameDay(safeParseDate(tx.dateTime), day)) {
            if (tx.type === 'income') income += tx.amount;
            else expense += tx.amount;
          }
        }
        return { name: format(day, 'EEE'), income, expense };
      });
    }
    if (period === 'yearly') {
      return Array.from({ length: 12 }, (_, m) => {
        const monthDate = new Date(cursorDate.getFullYear(), m, 1);
        let income = 0;
        let expense = 0;
        for (const tx of periodTransactions) {
          if (isSameMonth(safeParseDate(tx.dateTime), monthDate)) {
            if (tx.type === 'income') income += tx.amount;
            else expense += tx.amount;
          }
        }
        return { name: formatMonthShort(monthDate, language), income, expense };
      });
    }
    // Monthly: group by week 1..5
    const weeks = [
      { label: 'W1', income: 0, expense: 0 },
      { label: 'W2', income: 0, expense: 0 },
      { label: 'W3', income: 0, expense: 0 },
      { label: 'W4', income: 0, expense: 0 },
      { label: 'W5', income: 0, expense: 0 },
    ];
    for (const tx of periodTransactions) {
      const dom = safeParseDate(tx.dateTime).getDate();
      const idx = Math.min(4, Math.floor((dom - 1) / 7));
      if (tx.type === 'income') weeks[idx].income += tx.amount;
      else weeks[idx].expense += tx.amount;
    }
    return weeks.map((w) => ({ name: w.label, income: w.income, expense: w.expense }));
  }, [period, periodTransactions, rangeStart, cursorDate, language]);

  const handleExportPdf = () => {
    if (periodTransactions.length === 0) {
      showToast(t.reports.exportNoData, 'warning');
      return;
    }
    const slug = periodLabel.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
    exportReportToPDF(
      periodTransactions,
      periodLabel,
      currentAccount?.name || 'Personal',
      `my-money-manager-${slug}.pdf`
    );
    showToast(t.reports.exportSuccessPdf, 'success');
  };

  const handleExportExcel = () => {
    if (periodTransactions.length === 0) {
      showToast(t.reports.exportNoData, 'warning');
      return;
    }
    const slug = periodLabel.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
    exportTransactionsToExcel(
      periodTransactions,
      periodLabel,
      language,
      `my-money-manager-${slug}.xlsx`
    );
    showToast(t.reports.exportSuccessExcel, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header + Export Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.reports.title}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {t.reports.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#121C18] dark:text-slate-100 dark:hover:bg-[#192620] whitespace-nowrap"
          >
            <FileDown className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <span>{t.reports.exportPdf}</span>
          </button>
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>{t.reports.exportExcel}</span>
          </button>
        </div>
      </div>

      {/* Period Selector & Navigator */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between dark:border-[#1F2F28] dark:bg-[#121C18]">
        <div className="grid grid-cols-3 rounded-xl bg-slate-100 p-1 sm:w-auto dark:bg-[#0B1210]">
          {(['weekly', 'monthly', 'yearly'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`min-h-[36px] rounded-lg px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                period === p
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-[#192620] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {t.reports[p]}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <button
            type="button"
            onClick={() => shiftPeriod(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-[#1F2F28] dark:text-slate-300 dark:hover:bg-[#192620]"
            aria-label="Previous period"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[140px] text-center text-sm font-semibold text-slate-900 dark:text-white">
            {periodLabel}
          </span>
          <button
            type="button"
            onClick={() => shiftPeriod(1)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-[#1F2F28] dark:text-slate-300 dark:hover:bg-[#192620]"
            aria-label="Next period"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.reports.totalIncome}
          </p>
          <p className="mt-2 text-xl font-bold tabular-nums text-emerald-700 sm:text-2xl dark:text-emerald-400">
            {formatCurrency(stats.income)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.reports.totalExpenses}
          </p>
          <p className="mt-2 text-xl font-bold tabular-nums text-rose-600 sm:text-2xl dark:text-rose-400">
            {formatCurrency(stats.expense)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.reports.netSavings}
          </p>
          <p className="mt-2 text-xl font-bold tabular-nums text-slate-900 sm:text-2xl dark:text-white">
            {formatCurrency(stats.savings)}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
            <TrendingUp className="h-3 w-3" />
            {stats.savingsRate.toFixed(1)}% {t.reports.savingsRate}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1F2F28] dark:bg-[#121C18]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.reports.highestCategory}
          </p>
          {stats.highest ? (
            <>
              <p className="mt-2 truncate text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                {t.categories[stats.highest.category]}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                <Award className="h-3 w-3 text-amber-500" />
                {formatCurrency(stats.highest.amount)} ({Math.round(stats.highest.share)}%)
              </p>
            </>
          ) : (
            <p className="mt-2 text-base font-semibold text-slate-400">{t.reports.none}</p>
          )}
        </div>
      </section>

      {/* Trend + Month-to-Month Comparison Charts */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-7">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.reports.trendTitle}
            </h3>
            <span className="text-xs text-slate-400">{periodLabel}</span>
          </div>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis
                  dataKey="name"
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
                  formatter={(value) => formatCurrency(Number(value))}
                />
                <Bar dataKey="income" name={t.common.income} fill="#10B981" radius={[6, 6, 0, 0]} maxBarSize={24} />
                <Bar dataKey="expense" name={t.common.expense} fill="#F43F5E" radius={[6, 6, 0, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Month-to-Month Comparison */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18] lg:col-span-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.reports.comparisonTitle}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {monthComparison.curLabel} {t.reports.vsPreviousMonth} ({monthComparison.prevLabel})
            </p>
          </div>

          <div className="mt-4 h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthComparison.chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis
                  dataKey="metric"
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
                  formatter={(value) => formatCurrency(Number(value))}
                />
                <Bar dataKey="previous" name={monthComparison.prevLabel} fill="#94A3B8" radius={[6, 6, 0, 0]} maxBarSize={22} />
                <Bar dataKey="current" name={monthComparison.curLabel} fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-xs dark:border-[#1F2F28]">
            <div>
              <p className="text-slate-500 dark:text-slate-400">{t.common.income} {t.reports.changeLabel}</p>
              <p
                className={`mt-0.5 text-sm font-bold tabular-nums ${
                  monthComparison.incDelta >= 0
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {monthComparison.incDelta >= 0 ? '+' : ''}
                {monthComparison.incDelta.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400">{t.common.expense} {t.reports.changeLabel}</p>
              <p
                className={`mt-0.5 text-sm font-bold tabular-nums ${
                  monthComparison.expDelta <= 0
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {monthComparison.expDelta >= 0 ? '+' : ''}
                {monthComparison.expDelta.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ranked Category Breakdown */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-[#1F2F28] dark:bg-[#121C18]">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {t.reports.breakdownTitle}
        </h3>

        {stats.breakdown.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">{t.reports.noDataPeriod}</p>
        ) : (
          <div className="mt-4 space-y-4">
            {stats.breakdown.map((row) => {
              const meta = CATEGORY_MAP[row.category];
              const Icon = meta?.icon;
              return (
                <div key={row.category} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `${meta?.color || '#64748B'}1A`,
                          color: meta?.color || '#64748B',
                        }}
                      >
                        {Icon && <Icon className="h-4 w-4" />}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {t.categories[row.category]}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {row.count} {t.reports.txCount} · {row.share.toFixed(1)}% {t.reports.share}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                      {formatCurrency(row.amount)}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#1F2F28]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, row.share)}%`,
                        backgroundColor: meta?.color || '#059669',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
