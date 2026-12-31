import { format, isToday, isYesterday, parseISO } from 'date-fns';
import type { Language } from '../types';

export function formatCurrency(amount: number, symbol = '₹', showSign = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(safe);
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: abs % 1 !== 0 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(abs);
  if (safe < 0) return `-${symbol}${formatted}`;
  if (showSign && safe > 0) return `+${symbol}${formatted}`;
  return `${symbol}${formatted}`;
}

export function formatCompactCurrency(amount: number, symbol = '₹'): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(safe);
  const sign = safe < 0 ? '-' : '';
  if (abs >= 10000000) return `${sign}${symbol}${(abs / 10000000).toFixed(1)}Cr`;
  if (abs >= 100000) return `${sign}${symbol}${(abs / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `${sign}${symbol}${(abs / 1000).toFixed(abs >= 10000 ? 0 : 1)}k`;
  return `${sign}${symbol}${Math.round(abs)}`;
}

export function getLocalDateTimeInputValue(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

export function safeParseDate(dateStr: string): Date {
  try {
    const parsed = parseISO(dateStr);
    if (!isNaN(parsed.getTime())) return parsed;
  } catch {
    // ignore
  }
  const fallback = new Date(dateStr);
  return isNaN(fallback.getTime()) ? new Date() : fallback;
}

export function formatDateGroupLabel(
  dateStr: string,
  lang: Language,
  todayLabel: string,
  yesterdayLabel: string
): string {
  const d = safeParseDate(dateStr);
  if (isToday(d)) return todayLabel;
  if (isYesterday(d)) return yesterdayLabel;
  const locale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  try {
    return d.toLocaleDateString(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
    });
  } catch {
    return format(d, 'dd MMM yyyy');
  }
}

export function formatTimeShort(dateStr: string): string {
  const d = safeParseDate(dateStr);
  return format(d, 'hh:mm a');
}

export function formatDateTimeFull(dateStr: string): string {
  const d = safeParseDate(dateStr);
  return format(d, 'dd MMM yyyy, hh:mm a');
}

export function formatMonthLabel(year: number, monthIndex: number, lang: Language): string {
  const d = new Date(year, monthIndex, 1);
  const locale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  try {
    return d.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
  } catch {
    return format(d, 'MMMM yyyy');
  }
}

export function formatMonthShort(date: Date, lang: Language): string {
  const locale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  try {
    return date.toLocaleDateString(locale, { month: 'short' });
  } catch {
    return format(date, 'MMM');
  }
}

export function sanitizeSpreadsheetCell(value: string): string {
  if (!value) return '';
  const trimmed = String(value);
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

export function getMonthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function getDayKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}
