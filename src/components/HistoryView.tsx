import React, { useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Pencil,
  Trash2,
  RotateCcw,
  Wallet,
  Plus,
} from 'lucide-react';
import { isSameDay, isSameMonth, isSameWeek, subMonths } from 'date-fns';
import type { CategoryId, Transaction, TransactionType } from '../types';
import { ALL_CATEGORIES, CATEGORY_MAP } from '../constants/categories';
import { useApp } from '../context/AppContext';
import {
  formatCurrency,
  formatDateGroupLabel,
  formatTimeShort,
  getDayKey,
  safeParseDate,
} from '../utils/format';
import { ConfirmDialog } from './ConfirmDialog';

interface HistoryViewProps {
  onOpenAdd: (defaultType: TransactionType) => void;
  onEditTransaction: (tx: Transaction) => void;
}

type DatePreset = 'all' | 'today' | 'week' | 'month' | 'last_month' | 'custom';
type SortOption = 'newest' | 'oldest' | 'highest' | 'lowest';

export const HistoryView: React.FC<HistoryViewProps> = ({ onOpenAdd, onEditTransaction }) => {
  const { t, language, bundle, deleteTransaction } = useApp();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [datePreset, setDatePreset] = useState<DatePreset>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [deletingTx, setDeletingTx] = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const now = new Date();
    const lastMonth = subMonths(now, 1);
    const min = minAmount ? parseFloat(minAmount) : null;
    const max = maxAmount ? parseFloat(maxAmount) : null;
    const from = fromDate ? new Date(`${fromDate}T00:00:00`) : null;
    const to = toDate ? new Date(`${toDate}T23:59:59`) : null;

    const list = bundle.transactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
      if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;

      const d = safeParseDate(tx.dateTime);
      if (datePreset === 'today' && !isSameDay(d, now)) return false;
      if (datePreset === 'week' && !isSameWeek(d, now, { weekStartsOn: 1 })) return false;
      if (datePreset === 'month' && !isSameMonth(d, now)) return false;
      if (datePreset === 'last_month' && !isSameMonth(d, lastMonth)) return false;
      if (datePreset === 'custom') {
        if (from && d < from) return false;
        if (to && d > to) return false;
      }

      if (min !== null && Number.isFinite(min) && tx.amount < min) return false;
      if (max !== null && Number.isFinite(max) && tx.amount > max) return false;

      if (q) {
        const catName = (t.categories[tx.category] || '').toLowerCase();
        const pmName = (t.paymentMethods[tx.paymentMethod] || '').toLowerCase();
        const notes = (tx.notes || '').toLowerCase();
        const amt = String(tx.amount);
        if (!notes.includes(q) && !catName.includes(q) && !pmName.includes(q) && !amt.includes(q)) {
          return false;
        }
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'oldest') return safeParseDate(a.dateTime).getTime() - safeParseDate(b.dateTime).getTime();
      if (sortBy === 'highest') return b.amount - a.amount;
      if (sortBy === 'lowest') return a.amount - b.amount;
      return safeParseDate(b.dateTime).getTime() - safeParseDate(a.dateTime).getTime();
    });
  }, [bundle.transactions, search, typeFilter, categoryFilter, datePreset, fromDate, toDate, minAmount, maxAmount, sortBy, t]);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const tx of filtered) {
      if (tx.type === 'income') income += tx.amount;
      else expense += tx.amount;
    }
    return { income, expense, net: income - expense };
  }, [filtered]);

  // Group by date key (when sorted by date)
  const grouped = useMemo(() => {
    if (sortBy === 'highest' || sortBy === 'lowest') {
      return [{ key: 'all', label: '', items: filtered }];
    }
    const groups: { key: string; label: string; items: Transaction[] }[] = [];
    const indexMap = new Map<string, number>();
    for (const tx of filtered) {
      const key = getDayKey(safeParseDate(tx.dateTime));
      if (!indexMap.has(key)) {
        indexMap.set(key, groups.length);
        groups.push({
          key,
          label: formatDateGroupLabel(tx.dateTime, language, t.common.today, t.common.yesterday),
          items: [],
        });
      }
      groups[indexMap.get(key)!].items.push(tx);
    }
    return groups;
  }, [filtered, sortBy, language, t.common.today, t.common.yesterday]);

  const hasActiveFilters =
    search !== '' ||
    typeFilter !== 'all' ||
    categoryFilter !== 'all' ||
    datePreset !== 'all' ||
    minAmount !== '' ||
    maxAmount !== '';

  const resetFilters = () => {
    setSearch('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setDatePreset('all');
    setFromDate('');
    setToDate('');
    setMinAmount('');
    setMaxAmount('');
    setSortBy('newest');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.history.title}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {t.history.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenAdd('expense')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>{t.dashboard.addExpense}</span>
        </button>
      </div>

      {/* Search & Controls */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-[#1F2F28] dark:bg-[#121C18] space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.history.searchPlaceholder}
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Type Segmented Tabs */}
            <div className="flex flex-1 items-center rounded-xl bg-slate-100 p-1 sm:flex-none dark:bg-[#0B1210]">
              {(['all', 'expense', 'income'] as const).map((tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setTypeFilter(tp)}
                  className={`min-h-[34px] flex-1 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-none ${
                    typeFilter === tp
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-[#192620] dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {tp === 'all' ? t.common.all : tp === 'expense' ? t.common.expense : t.common.income}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={`flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                showFilters || hasActiveFilters
                  ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-200'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">{t.history.moreFilters}</span>
            </button>
          </div>
        </div>

        {/* Date Preset Quick Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: t.common.allTime },
              { id: 'today', label: t.common.today },
              { id: 'week', label: t.common.thisWeek },
              { id: 'month', label: t.common.thisMonth },
              { id: 'last_month', label: t.common.lastMonth },
              { id: 'custom', label: t.common.dateAndTime.split('&')[0].trim() },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setDatePreset(p.id)}
              className={`min-h-[34px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                datePreset === p.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0B1210] dark:text-slate-300 dark:hover:bg-[#192620]'
              }`}
            >
              {p.label}
            </button>
          ))}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex min-h-[34px] items-center gap-1 px-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.history.resetFilters}</span>
            </button>
          )}
        </div>

        {/* Advanced Filter Panel */}
        {(showFilters || datePreset === 'custom') && (
          <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-5 dark:border-[#1F2F28]">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t.common.category}
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
              >
                <option value="all">{t.history.allCategories}</option>
                {ALL_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t.categories[c.id]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t.history.fromDate}
              </label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setDatePreset('custom');
                }}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs tabular-nums text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t.history.toDate}
              </label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setDatePreset('custom');
                }}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs tabular-nums text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t.history.minAmount}
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs tabular-nums text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t.history.maxAmount}
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="∞"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs tabular-nums text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t.history.sortBy}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white"
              >
                <option value="newest">{t.history.sortNewest}</option>
                <option value="oldest">{t.history.sortOldest}</option>
                <option value="highest">{t.history.sortHighest}</option>
                <option value="lowest">{t.history.sortLowest}</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Filtered Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm dark:border-[#1F2F28] dark:bg-[#121C18]">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          {filtered.length} {t.history.showingCount}
        </span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs sm:text-sm tabular-nums">
          <span className="text-slate-500 dark:text-slate-400">
            {t.history.filteredIncome}:{' '}
            <strong className="text-emerald-700 dark:text-emerald-400">
              {formatCurrency(totals.income)}
            </strong>
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {t.history.filteredExpense}:{' '}
            <strong className="text-rose-600 dark:text-rose-400">
              {formatCurrency(totals.expense)}
            </strong>
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {t.history.filteredNet}:{' '}
            <strong className="text-slate-900 dark:text-white">
              {formatCurrency(totals.net)}
            </strong>
          </span>
        </div>
      </div>

      {/* Transaction List */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-[#243830] dark:bg-[#121C18]">
          <Wallet className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
          <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
            {t.history.emptyTitle}
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.history.emptyDesc}</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.history.resetFilters}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {grouped.map((group) => (
            <div
              key={group.key}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-[#1F2F28] dark:bg-[#121C18]"
            >
              {group.label && (
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-2.5 text-xs font-semibold text-slate-600 dark:border-[#1F2F28] dark:bg-[#0F1814] dark:text-slate-300">
                  <span>{group.label}</span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {formatCurrency(
                      group.items.reduce(
                        (s, item) => s + (item.type === 'income' ? item.amount : -item.amount),
                        0
                      ),
                      '₹',
                      true
                    )}
                  </span>
                </div>
              )}

              <div className="divide-y divide-slate-100 dark:divide-[#1F2F28]">
                {group.items.map((tx) => {
                  const meta = CATEGORY_MAP[tx.category];
                  const Icon = meta?.icon || Wallet;
                  const isIncome = tx.type === 'income';
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50/60 sm:px-5 dark:hover:bg-[#16221D]"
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
                            {t.categories[tx.category]} · {t.paymentMethods[tx.paymentMethod]} ·{' '}
                            {formatTimeShort(tx.dateTime)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <span
                          className={`text-sm font-bold tabular-nums sm:text-base ${
                            isIncome
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {isIncome ? '+' : '-'}
                          {formatCurrency(tx.amount)}
                        </span>
                        <div className="flex items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => onEditTransaction(tx)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-emerald-700 dark:hover:bg-[#192620] dark:hover:text-emerald-400"
                            aria-label={t.common.edit}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingTx(tx)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                            aria-label={t.common.delete}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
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
