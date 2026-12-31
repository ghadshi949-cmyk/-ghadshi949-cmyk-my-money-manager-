import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';
import type { CategoryId, PaymentMethod, Transaction, TransactionType } from '../types';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  PAYMENT_METHODS,
  QUICK_AMOUNTS,
} from '../constants/categories';
import { useApp } from '../context/AppContext';
import { getLocalDateTimeInputValue } from '../utils/format';

interface TransactionModalProps {
  open: boolean;
  defaultType?: TransactionType;
  editingTransaction?: Transaction | null;
  onClose: () => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  open,
  defaultType = 'expense',
  editingTransaction,
  onClose,
}) => {
  const { t, addTransaction, updateTransaction } = useApp();

  const [type, setType] = useState<TransactionType>(defaultType);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryId>('food_drinks');
  const [dateTime, setDateTime] = useState(getLocalDateTimeInputValue());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');
    if (editingTransaction) {
      setType(editingTransaction.type);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setDateTime(
        editingTransaction.dateTime.length >= 16
          ? editingTransaction.dateTime.slice(0, 16)
          : getLocalDateTimeInputValue(new Date(editingTransaction.dateTime))
      );
      setPaymentMethod(editingTransaction.paymentMethod);
      setNotes(editingTransaction.notes || '');
    } else {
      setType(defaultType);
      setAmount('');
      setCategory(defaultType === 'expense' ? 'food_drinks' : 'monthly_salary');
      setDateTime(getLocalDateTimeInputValue());
      setPaymentMethod('upi');
      setNotes('');
    }
  }, [open, editingTransaction, defaultType]);

  if (!open) return null;

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeSwitch = (nextType: TransactionType) => {
    setType(nextType);
    const validIds = (nextType === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map(
      (c) => c.id
    );
    if (!validIds.includes(category)) {
      setCategory(nextType === 'expense' ? 'food_drinks' : 'monthly_salary');
    }
  };

  const handleQuickAmount = (val: number) => {
    const current = parseFloat(amount);
    const next = Number.isFinite(current) && current > 0 ? current + val : val;
    setAmount(String(next));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError(t.txModal.errorAmount);
      return;
    }

    const payload = {
      type,
      amount: numericAmount,
      category,
      dateTime: dateTime || getLocalDateTimeInputValue(),
      paymentMethod,
      notes: notes.trim(),
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  };

  const title = editingTransaction
    ? type === 'expense'
      ? t.txModal.editExpenseTitle
      : t.txModal.editIncomeTitle
    : type === 'expense'
    ? t.txModal.addExpenseTitle
    : t.txModal.addIncomeTitle;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full flex-col rounded-t-3xl border border-slate-200 bg-white shadow-2xl dark:border-[#1F2F28] dark:bg-[#121C18] sm:max-w-lg sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-[#1F2F28]">
          <h2 id="tx-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#192620] dark:hover:text-slate-200"
            aria-label={t.common.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Type Switcher */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-[#0B1210]">
            <button
              type="button"
              onClick={() => handleTypeSwitch('expense')}
              className={`min-h-[42px] rounded-lg text-sm font-semibold transition-colors ${
                type === 'expense'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {t.common.expense}
            </button>
            <button
              type="button"
              onClick={() => handleTypeSwitch('income')}
              className={`min-h-[42px] rounded-lg text-sm font-semibold transition-colors ${
                type === 'income'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {t.common.income}
            </button>
          </div>

          {/* Amount Input */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.common.amount} (₹)
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">
                ₹
              </span>
              <input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                autoFocus
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError('');
                }}
                placeholder="0"
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-2xl font-bold tabular-nums text-slate-900 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
              />
            </div>

            {/* Quick Amount Buttons */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {QUICK_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleQuickAmount(val)}
                  className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold tabular-nums text-slate-700 transition-colors hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-200 dark:hover:border-emerald-500/60"
                >
                  +₹{val}
                </button>
              ))}
            </div>
            {error && (
              <p className="mt-2 text-xs font-medium text-red-600 dark:text-red-400">{error}</p>
            )}
          </div>

          {/* Category Grid */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.txModal.selectCategory}
            </label>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`relative flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-2 text-center transition-all ${
                      selected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#0F1814] dark:text-slate-300 dark:hover:bg-[#16221D]'
                    }`}
                  >
                    {selected && (
                      <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${cat.color}1A`, color: cat.color }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="line-clamp-2 text-[11px] font-medium leading-tight">
                      {t.categories[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date & Time + Payment Method */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.common.dateAndTime}
              </label>
              <input
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                required
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm tabular-nums text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.common.paymentMethod}
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm.id} value={pm.id}>
                    {t.paymentMethods[pm.id]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.common.notes}
            </label>
            <textarea
              rows={2}
              maxLength={300}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.txModal.notesPlaceholder}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none dark:border-[#1F2F28] dark:bg-[#0B1210] dark:text-white dark:focus:border-emerald-500"
            />
          </div>

          {/* Action Footer */}
          <div className="flex items-center gap-3 pb-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-[#1F2F28] dark:bg-[#192620] dark:text-slate-200 dark:hover:bg-[#21312A]"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className={`min-h-[46px] flex-[2] rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
                type === 'expense'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {editingTransaction ? t.txModal.updateTransaction : t.txModal.saveTransaction}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
