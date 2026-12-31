import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { BackupPayload, Transaction, UserDataBundle } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { formatDateTimeFull, sanitizeSpreadsheetCell } from './format';

export function exportTransactionsToExcel(
  transactions: Transaction[],
  periodLabel: string,
  language: 'en' | 'mr' | 'hi',
  filename = 'my-money-manager-report.xlsx'
): void {
  const t = TRANSLATIONS[language];
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()
  );

  const totalIncome = sorted.filter((x) => x.type === 'income').reduce((s, x) => s + x.amount, 0);
  const totalExpense = sorted.filter((x) => x.type === 'expense').reduce((s, x) => s + x.amount, 0);
  const savings = totalIncome - totalExpense;

  const summaryRows = [
    ['MY MONEY MANAGER', t.tagline],
    ['Period', sanitizeSpreadsheetCell(periodLabel)],
    [t.reports.totalIncome, totalIncome],
    [t.reports.totalExpenses, totalExpense],
    [t.reports.netSavings, savings],
    [t.reports.savingsRate, totalIncome > 0 ? `${((savings / totalIncome) * 100).toFixed(1)}%` : '0%'],
  ];

  const txRows = sorted.map((tx) => ({
    Date: sanitizeSpreadsheetCell(formatDateTimeFull(tx.dateTime)),
    Type: tx.type === 'income' ? t.common.income : t.common.expense,
    Category: sanitizeSpreadsheetCell(t.categories[tx.category] || tx.category),
    Amount_INR: tx.amount,
    Payment_Method: sanitizeSpreadsheetCell(t.paymentMethods[tx.paymentMethod] || tx.paymentMethod),
    Notes: sanitizeSpreadsheetCell(tx.notes || ''),
  }));

  const wb = XLSX.utils.book_new();
  const summaryWs = XLSX.utils.aoa_to_sheet(summaryRows);
  summaryWs['!cols'] = [{ wch: 24 }, { wch: 28 }];
  XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');

  const txWs = XLSX.utils.json_to_sheet(txRows);
  txWs['!cols'] = [
    { wch: 22 },
    { wch: 12 },
    { wch: 24 },
    { wch: 14 },
    { wch: 18 },
    { wch: 36 },
  ];
  XLSX.utils.book_append_sheet(wb, txWs, 'Transactions');

  XLSX.writeFile(wb, filename);
}

export function exportReportToPDF(
  transactions: Transaction[],
  periodLabel: string,
  accountName: string,
  filename = 'my-money-manager-report.pdf'
): void {
  // jsPDF built-in fonts support ASCII/Latin cleanly, so we render English labels and "INR"
  const en = TRANSLATIONS.en;
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()
  );

  const totalIncome = sorted.filter((x) => x.type === 'income').reduce((s, x) => s + x.amount, 0);
  const totalExpense = sorted.filter((x) => x.type === 'expense').reduce((s, x) => s + x.amount, 0);
  const savings = totalIncome - totalExpense;
  const fmtINR = (val: number) =>
    `INR ${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(val)}`;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header band
  doc.setFillColor(5, 150, 105);
  doc.rect(0, 0, pageWidth, 84, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('MY MONEY MANAGER', 40, 38);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Financial Report  |  ${periodLabel}`, 40, 58);
  doc.text(`Account: ${accountName.replace(/[^\x20-\x7E]/g, '') || 'Personal'}`, pageWidth - 40, 58, {
    align: 'right',
  });

  // Summary KPI boxes
  const yStart = 108;
  const boxW = (pageWidth - 104) / 3;
  const cards = [
    { label: 'Total Income', value: fmtINR(totalIncome), color: [5, 150, 105] as [number, number, number] },
    { label: 'Total Expenses', value: fmtINR(totalExpense), color: [220, 38, 38] as [number, number, number] },
    { label: 'Net Savings', value: fmtINR(savings), color: [15, 23, 42] as [number, number, number] },
  ];
  cards.forEach((card, i) => {
    const x = 40 + i * (boxW + 12);
    doc.setFillColor(246, 249, 247);
    doc.setDrawColor(226, 232, 229);
    doc.roundedRect(x, yStart, boxW, 56, 6, 6, 'FD');
    doc.setTextColor(82, 102, 94);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(card.label, x + 12, yStart + 20);
    doc.setTextColor(...card.color);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text(card.value, x + 12, yStart + 42);
  });

  // Category Summary Table
  const catTotals: Record<string, number> = {};
  sorted
    .filter((x) => x.type === 'expense')
    .forEach((tx) => {
      catTotals[tx.category] = (catTotals[tx.category] || 0) + tx.amount;
    });
  const catEntries = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

  let currentY = yStart + 82;
  if (catEntries.length > 0) {
    doc.setTextColor(15, 31, 26);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Expense Breakdown by Category', 40, currentY);

    autoTable(doc, {
      startY: currentY + 10,
      head: [['Category', 'Amount', 'Share']],
      body: catEntries.map(([cat, amount]) => [
        en.categories[cat as keyof typeof en.categories] || cat,
        fmtINR(amount),
        totalExpense > 0 ? `${((amount / totalExpense) * 100).toFixed(1)}%` : '0%',
      ]),
      theme: 'striped',
      headStyles: { fillColor: [5, 150, 105], textColor: 255, fontSize: 9 },
      bodyStyles: { fontSize: 9, textColor: [30, 41, 59] },
      columnStyles: { 1: { halign: 'right' }, 2: { halign: 'right' } },
      margin: { left: 40, right: 40 },
    });
    currentY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY ?? currentY + 120;
    currentY += 24;
  }

  // Transaction Ledger
  doc.setTextColor(15, 31, 26);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Transactions Ledger', 40, currentY);

  autoTable(doc, {
    startY: currentY + 10,
    head: [['Date & Time', 'Type', 'Category', 'Method', 'Notes', 'Amount']],
    body: sorted.map((tx) => [
      formatDateTimeFull(tx.dateTime),
      tx.type === 'income' ? 'Income' : 'Expense',
      en.categories[tx.category] || tx.category,
      en.paymentMethods[tx.paymentMethod] || tx.paymentMethod,
      (tx.notes || '').replace(/[^\x20-\x7E]/g, '').slice(0, 32) || '-',
      `${tx.type === 'income' ? '+' : '-'}${fmtINR(tx.amount)}`,
    ]),
    theme: 'grid',
    headStyles: { fillColor: [15, 31, 26], textColor: 255, fontSize: 8.5 },
    bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
    columnStyles: { 5: { halign: 'right', fontStyle: 'bold' } },
    margin: { left: 40, right: 40 },
  });

  doc.save(filename);
}

export function downloadJsonBackup(accountName: string, data: UserDataBundle): void {
  const payload: BackupPayload = {
    app: 'MY_MONEY_MANAGER',
    version: 1,
    exportedAt: new Date().toISOString(),
    accountName,
    data,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `my-money-manager-backup-${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseAndValidateBackup(rawText: string): BackupPayload {
  const parsed = JSON.parse(rawText) as Partial<BackupPayload>;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON structure');
  }
  if (parsed.app !== 'MY_MONEY_MANAGER' || !parsed.data || !Array.isArray(parsed.data.transactions)) {
    throw new Error('Unrecognized backup format');
  }

  const validTransactions: Transaction[] = parsed.data.transactions
    .filter((tx): tx is Transaction => {
      return (
        tx !== null &&
        typeof tx === 'object' &&
        typeof tx.id === 'string' &&
        (tx.type === 'income' || tx.type === 'expense') &&
        typeof tx.amount === 'number' &&
        Number.isFinite(tx.amount) &&
        tx.amount > 0 &&
        typeof tx.category === 'string' &&
        typeof tx.dateTime === 'string'
      );
    })
    .map((tx) => ({
      id: tx.id.slice(0, 128),
      type: tx.type,
      amount: Math.round(tx.amount * 100) / 100,
      category: tx.category,
      dateTime: tx.dateTime,
      paymentMethod: tx.paymentMethod || 'other',
      notes: typeof tx.notes === 'string' ? tx.notes.slice(0, 300) : '',
      createdAt: tx.createdAt || new Date().toISOString(),
      updatedAt: tx.updatedAt || new Date().toISOString(),
    }));

  return {
    app: 'MY_MONEY_MANAGER',
    version: 1,
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
    accountName: typeof parsed.accountName === 'string' ? parsed.accountName.slice(0, 80) : 'Backup',
    data: {
      version: 1,
      transactions: validTransactions,
      budgets: {
        dailyLimit: Math.max(0, Number(parsed.data.budgets?.dailyLimit) || 0),
        weeklyLimit: Math.max(0, Number(parsed.data.budgets?.weeklyLimit) || 0),
        monthlyLimit: Math.max(0, Number(parsed.data.budgets?.monthlyLimit) || 0),
        categoryLimits: parsed.data.budgets?.categoryLimits || {},
      },
      reminders: {
        dailyReminderEnabled: Boolean(parsed.data.reminders?.dailyReminderEnabled),
        dailyReminderTime:
          typeof parsed.data.reminders?.dailyReminderTime === 'string'
            ? parsed.data.reminders.dailyReminderTime
            : '20:30',
        dailyReminderMessage:
          typeof parsed.data.reminders?.dailyReminderMessage === 'string'
            ? parsed.data.reminders.dailyReminderMessage.slice(0, 200)
            : '',
        budgetAlertsEnabled: parsed.data.reminders?.budgetAlertsEnabled !== false,
        alertThresholdPercent: Math.min(
          100,
          Math.max(10, Number(parsed.data.reminders?.alertThresholdPercent) || 80)
        ),
      },
      preferences: {
        language:
          parsed.data.preferences?.language === 'mr' || parsed.data.preferences?.language === 'hi'
            ? parsed.data.preferences.language
            : 'en',
        theme: parsed.data.preferences?.theme === 'dark' ? 'dark' : 'light',
        currencySymbol: '₹',
      },
      updatedAt: new Date().toISOString(),
    },
  };
}
