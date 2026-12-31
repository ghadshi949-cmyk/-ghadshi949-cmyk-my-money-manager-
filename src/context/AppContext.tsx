import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSameDay, isSameMonth, isSameWeek } from 'date-fns';
import type {
  BackupPayload,
  BudgetAlert,
  BudgetSettings,
  ExpenseCategory,
  Language,
  ReminderSettings,
  ThemeMode,
  ToastMessage,
  Transaction,
  UserAccount,
  UserDataBundle,
  UserPreferences,
} from '../types';
import { TRANSLATIONS, type TranslationStrings } from '../i18n/translations';
import { generateId, hashSecret, verifySecret } from '../utils/crypto';
import { formatCurrency, safeParseDate } from '../utils/format';
import { buildSampleData } from '../utils/sampleData';
import { EXPENSE_CATEGORY_IDS } from '../constants/categories';

const ACCOUNTS_KEY = 'mmm_accounts_v1';
const ACTIVE_ACCOUNT_KEY = 'mmm_active_account_v1';
const GLOBAL_PREFS_KEY = 'mmm_global_prefs_v1';
const dataKeyFor = (userId: string) => `mmm_data_${userId}`;

const DEFAULT_BUDGETS: BudgetSettings = {
  dailyLimit: 0,
  weeklyLimit: 0,
  monthlyLimit: 0,
  categoryLimits: {},
};

const DEFAULT_REMINDERS: ReminderSettings = {
  dailyReminderEnabled: true,
  dailyReminderTime: '20:30',
  dailyReminderMessage: '',
  budgetAlertsEnabled: true,
  alertThresholdPercent: 80,
};

const DEFAULT_PREFS: UserPreferences = {
  language: 'en',
  theme: 'light',
  currencySymbol: '₹',
};

function createEmptyBundle(prefs?: Partial<UserPreferences>): UserDataBundle {
  return {
    version: 1,
    transactions: [],
    budgets: { ...DEFAULT_BUDGETS, categoryLimits: {} },
    reminders: { ...DEFAULT_REMINDERS },
    preferences: { ...DEFAULT_PREFS, ...prefs },
    updatedAt: new Date().toISOString(),
  };
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota full or unavailable
  }
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  availableBalance: number;
  todayExpenses: number;
  weeklyExpenses: number;
  monthlyExpenses: number;
  monthlyIncome: number;
  totalSavings: number;
  savingsRate: number;
  monthlyCategorySpend: Record<ExpenseCategory, number>;
  hasExpenseToday: boolean;
}

interface AppContextValue {
  accounts: UserAccount[];
  currentAccount: UserAccount | null;
  isLocked: boolean;
  bundle: UserDataBundle;
  language: Language;
  theme: ThemeMode;
  t: TranslationStrings;
  summary: FinancialSummary;
  alerts: BudgetAlert[];
  toasts: ToastMessage[];
  dismissedAlertIds: string[];
  // Auth
  signUp: (name: string, email: string, password: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
  continueAsGuest: (name?: string) => void;
  selectSavedAccount: (accountId: string) => void;
  signOut: () => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<string | null>;
  // PIN lock
  setPin: (pin: string) => Promise<void>;
  disablePin: () => void;
  verifyPin: (pin: string) => Promise<boolean>;
  lockApp: () => void;
  unlockApp: () => void;
  // Data CRUD
  addTransaction: (input: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTransaction: (id: string, input: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteTransaction: (id: string) => void;
  updateBudgets: (next: BudgetSettings) => void;
  updateReminders: (next: ReminderSettings) => void;
  setLanguage: (lang: Language) => void;
  setTheme: (mode: ThemeMode) => void;
  loadSampleData: () => void;
  restoreBackup: (payload: BackupPayload, mode: 'merge' | 'replace') => void;
  clearAllData: () => void;
  // Alerts & Toasts
  dismissAlert: (id: string) => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  sendBrowserNotification: (title: string, body: string) => Promise<boolean>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<UserAccount[]>(() => readJson<UserAccount[]>(ACCOUNTS_KEY, []));
  const [activeId, setActiveId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_ACCOUNT_KEY);
    } catch {
      return null;
    }
  });
  const [globalPrefs, setGlobalPrefs] = useState<UserPreferences>(() =>
    readJson<UserPreferences>(GLOBAL_PREFS_KEY, DEFAULT_PREFS)
  );
  const [bundle, setBundle] = useState<UserDataBundle>(() => createEmptyBundle(DEFAULT_PREFS));
  const [isLocked, setIsLocked] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [dismissedAlertIds, setDismissedAlertIds] = useState<string[]>([]);
  const [initializedLockCheck, setInitializedLockCheck] = useState(false);

  const currentAccount = useMemo(
    () => accounts.find((a) => a.id === activeId) || null,
    [accounts, activeId]
  );

  // Persist accounts
  useEffect(() => {
    writeJson(ACCOUNTS_KEY, accounts);
  }, [accounts]);

  // Persist active account ID
  useEffect(() => {
    try {
      if (activeId) localStorage.setItem(ACTIVE_ACCOUNT_KEY, activeId);
      else localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
    } catch {
      // ignore
    }
  }, [activeId]);

  // Load user's isolated bundle whenever active account changes
  useEffect(() => {
    if (!currentAccount) {
      setBundle(createEmptyBundle(globalPrefs));
      setIsLocked(false);
      return;
    }
    const stored = readJson<UserDataBundle | null>(dataKeyFor(currentAccount.id), null);
    if (stored && Array.isArray(stored.transactions)) {
      setBundle({
        version: 1,
        transactions: stored.transactions,
        budgets: {
          ...DEFAULT_BUDGETS,
          ...(stored.budgets || {}),
          categoryLimits: { ...(stored.budgets?.categoryLimits || {}) },
        },
        reminders: { ...DEFAULT_REMINDERS, ...(stored.reminders || {}) },
        preferences: { ...DEFAULT_PREFS, ...(stored.preferences || {}) },
        updatedAt: stored.updatedAt || new Date().toISOString(),
      });
    } else {
      const fresh = createEmptyBundle(globalPrefs);
      setBundle(fresh);
      writeJson(dataKeyFor(currentAccount.id), fresh);
    }

    if (!initializedLockCheck) {
      if (currentAccount.pin) {
        setIsLocked(true);
      }
      setInitializedLockCheck(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAccount?.id]);

  // Persist current user's bundle
  const persistBundle = useCallback(
    (next: UserDataBundle) => {
      setBundle(next);
      if (currentAccount) {
        writeJson(dataKeyFor(currentAccount.id), next);
      }
    },
    [currentAccount]
  );

  const language: Language = currentAccount ? bundle.preferences.language : globalPrefs.language;
  const theme: ThemeMode = currentAccount ? bundle.preferences.theme : globalPrefs.theme;
  const t = TRANSLATIONS[language];

  // Sync theme to document root & meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0B1210' : '#059669');
    }
  }, [theme]);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = generateId('toast');
    setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const sendBrowserNotification = useCallback(async (title: string, body: string): Promise<boolean> => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return false;
    }
    try {
      if (Notification.permission === 'granted') {
        new Notification(title, { body, icon: '/icon.svg' });
        return true;
      }
      if (Notification.permission === 'default') {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          new Notification(title, { body, icon: '/icon.svg' });
          return true;
        }
      }
    } catch {
      return false;
    }
    return false;
  }, []);

  // Financial summary calculations
  const summary = useMemo<FinancialSummary>(() => {
    const now = new Date();
    let totalIncome = 0;
    let totalExpenses = 0;
    let todayExpenses = 0;
    let weeklyExpenses = 0;
    let monthlyExpenses = 0;
    let monthlyIncome = 0;
    let hasExpenseToday = false;

    const monthlyCategorySpend = EXPENSE_CATEGORY_IDS.reduce((acc, cat) => {
      acc[cat] = 0;
      return acc;
    }, {} as Record<ExpenseCategory, number>);

    for (const tx of bundle.transactions) {
      const d = safeParseDate(tx.dateTime);
      if (tx.type === 'income') {
        totalIncome += tx.amount;
        if (isSameMonth(d, now)) monthlyIncome += tx.amount;
      } else {
        totalExpenses += tx.amount;
        if (isSameDay(d, now)) {
          todayExpenses += tx.amount;
          hasExpenseToday = true;
        }
        if (isSameWeek(d, now, { weekStartsOn: 1 })) {
          weeklyExpenses += tx.amount;
        }
        if (isSameMonth(d, now)) {
          monthlyExpenses += tx.amount;
          if (tx.category in monthlyCategorySpend) {
            monthlyCategorySpend[tx.category as ExpenseCategory] += tx.amount;
          }
        }
      }
    }

    const availableBalance = totalIncome - totalExpenses;
    const totalSavings = Math.max(0, totalIncome - totalExpenses);
    const savingsRate = totalIncome > 0 ? Math.max(0, ((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

    return {
      totalIncome,
      totalExpenses,
      availableBalance,
      todayExpenses,
      weeklyExpenses,
      monthlyExpenses,
      monthlyIncome,
      totalSavings,
      savingsRate,
      monthlyCategorySpend,
      hasExpenseToday,
    };
  }, [bundle.transactions]);

  // Smart budget alerts & daily reminder computation
  const alerts = useMemo<BudgetAlert[]>(() => {
    const list: BudgetAlert[] = [];
    const { budgets, reminders } = bundle;
    const threshold = reminders.alertThresholdPercent || 80;

    if (reminders.budgetAlertsEnabled) {
      const checkBudget = (id: string, label: string, spent: number, limit: number, category?: ExpenseCategory) => {
        if (limit <= 0) return;
        const pct = (spent / limit) * 100;
        if (pct >= 100) {
          list.push({
            id,
            severity: 'danger',
            title: `${label} — ${t.common.exceeded}`,
            message: `${formatCurrency(spent)} ${t.budgets.spentOf} ${formatCurrency(limit)} (${t.budgets.overBy} ${formatCurrency(spent - limit)})`,
            category,
            percentUsed: pct,
            spent,
            limit,
          });
        } else if (pct >= threshold) {
          list.push({
            id,
            severity: 'warning',
            title: `${label} — ${t.common.nearLimit}`,
            message: `${Math.round(pct)}% · ${formatCurrency(limit - spent)} ${t.budgets.leftToSpend}`,
            category,
            percentUsed: pct,
            spent,
            limit,
          });
        }
      };

      checkBudget('overall_daily', t.budgets.dailyBudget, summary.todayExpenses, budgets.dailyLimit);
      checkBudget('overall_weekly', t.budgets.weeklyBudget, summary.weeklyExpenses, budgets.weeklyLimit);
      checkBudget('overall_monthly', t.budgets.monthlyBudget, summary.monthlyExpenses, budgets.monthlyLimit);

      for (const cat of EXPENSE_CATEGORY_IDS) {
        const limit = budgets.categoryLimits[cat] || 0;
        if (limit > 0) {
          checkBudget(
            `cat_${cat}`,
            t.categories[cat],
            summary.monthlyCategorySpend[cat] || 0,
            limit,
            cat
          );
        }
      }
    }

    if (reminders.dailyReminderEnabled && !summary.hasExpenseToday && currentAccount) {
      const [hStr, mStr] = (reminders.dailyReminderTime || '20:30').split(':');
      const now = new Date();
      const target = new Date();
      target.setHours(Number(hStr) || 20, Number(mStr) || 30, 0, 0);
      if (now >= target) {
        list.unshift({
          id: `daily_reminder_${now.toISOString().slice(0, 10)}`,
          severity: 'info',
          title: t.budgets.todayReminderBannerTitle,
          message: reminders.dailyReminderMessage || t.budgets.todayReminderBannerDesc,
        });
      }
    }

    return list;
  }, [bundle, summary, t, currentAccount]);

  const dismissAlert = useCallback((id: string) => {
    setDismissedAlertIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  // Auth actions
  const signUp = useCallback(
    async (name: string, email: string, password: string): Promise<string | null> => {
      const trimmedName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();
      if (!trimmedName || !normalizedEmail || !password) return t.auth.errorRequired;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return t.auth.errorInvalidEmail;
      if (password.length < 6) return t.auth.errorShortPassword;
      if (accounts.some((a) => a.email.toLowerCase() === normalizedEmail && !a.isGuest)) {
        return t.auth.errorAccountExists;
      }

      const hashed = await hashSecret(password);
      const newAcc: UserAccount = {
        id: generateId('usr'),
        name: trimmedName,
        email: normalizedEmail,
        password: hashed,
        pin: null,
        createdAt: new Date().toISOString(),
      };
      setAccounts((prev) => [...prev, newAcc]);
      const freshBundle = createEmptyBundle(globalPrefs);
      writeJson(dataKeyFor(newAcc.id), freshBundle);
      setBundle(freshBundle);
      setActiveId(newAcc.id);
      setIsLocked(false);
      setDismissedAlertIds([]);
      return null;
    },
    [accounts, globalPrefs, t]
  );

  const signIn = useCallback(
    async (email: string, password: string): Promise<string | null> => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail || !password) return t.auth.errorRequired;
      const found = accounts.find((a) => a.email.toLowerCase() === normalizedEmail && !a.isGuest);
      if (!found || !found.password) return t.auth.errorInvalidCredentials;
      const ok = await verifySecret(password, found.password);
      if (!ok) return t.auth.errorInvalidCredentials;
      setActiveId(found.id);
      setIsLocked(Boolean(found.pin));
      setDismissedAlertIds([]);
      return null;
    },
    [accounts, t]
  );

  const continueAsGuest = useCallback(
    (name = 'Personal Account') => {
      const existingGuest = accounts.find((a) => a.isGuest);
      if (existingGuest) {
        setActiveId(existingGuest.id);
        setIsLocked(Boolean(existingGuest.pin));
        return;
      }
      const guestAcc: UserAccount = {
        id: generateId('guest'),
        name,
        email: 'local@device',
        isGuest: true,
        pin: null,
        createdAt: new Date().toISOString(),
      };
      setAccounts((prev) => [...prev, guestAcc]);
      const freshBundle = createEmptyBundle(globalPrefs);
      writeJson(dataKeyFor(guestAcc.id), freshBundle);
      setBundle(freshBundle);
      setActiveId(guestAcc.id);
      setIsLocked(false);
      setDismissedAlertIds([]);
    },
    [accounts, globalPrefs]
  );

  const selectSavedAccount = useCallback(
    (accountId: string) => {
      const target = accounts.find((a) => a.id === accountId);
      if (!target) return;
      setActiveId(target.id);
      setIsLocked(Boolean(target.pin));
      setDismissedAlertIds([]);
    },
    [accounts]
  );

  const signOut = useCallback(() => {
    setActiveId(null);
    setIsLocked(false);
    setDismissedAlertIds([]);
  }, []);

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string): Promise<string | null> => {
      if (!currentAccount || currentAccount.isGuest || !currentAccount.password) {
        return t.auth.errorInvalidCredentials;
      }
      const ok = await verifySecret(currentPassword, currentAccount.password);
      if (!ok) return t.auth.errorInvalidCredentials;
      if (newPassword.length < 6) return t.auth.errorShortPassword;
      const hashed = await hashSecret(newPassword);
      setAccounts((prev) =>
        prev.map((a) => (a.id === currentAccount.id ? { ...a, password: hashed } : a))
      );
      showToast(t.settings.passwordUpdated, 'success');
      return null;
    },
    [currentAccount, showToast, t]
  );

  // PIN lock actions
  const setPin = useCallback(
    async (pin: string) => {
      if (!currentAccount) return;
      const hashed = await hashSecret(pin);
      setAccounts((prev) =>
        prev.map((a) => (a.id === currentAccount.id ? { ...a, pin: hashed } : a))
      );
      showToast(t.pin.pinEnabled, 'success');
    },
    [currentAccount, showToast, t]
  );

  const disablePin = useCallback(() => {
    if (!currentAccount) return;
    setAccounts((prev) =>
      prev.map((a) => (a.id === currentAccount.id ? { ...a, pin: null } : a))
    );
    setIsLocked(false);
    showToast(t.pin.pinDisabled, 'info');
  }, [currentAccount, showToast, t]);

  const verifyPin = useCallback(
    async (pin: string): Promise<boolean> => {
      if (!currentAccount || !currentAccount.pin) return true;
      return verifySecret(pin, currentAccount.pin);
    },
    [currentAccount]
  );

  const lockApp = useCallback(() => {
    if (currentAccount?.pin) setIsLocked(true);
  }, [currentAccount]);

  const unlockApp = useCallback(() => setIsLocked(false), []);

  // Transaction CRUD
  const addTransaction = useCallback(
    (input: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
      const nowIso = new Date().toISOString();
      const tx: Transaction = {
        ...input,
        id: generateId('tx'),
        amount: Math.round(input.amount * 100) / 100,
        notes: input.notes.trim().slice(0, 300),
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      const next: UserDataBundle = {
        ...bundle,
        transactions: [tx, ...bundle.transactions],
        updatedAt: nowIso,
      };
      persistBundle(next);
      showToast(t.txModal.savedSuccess, 'success');

      // Immediate budget exceed check
      if (tx.type === 'expense' && bundle.reminders.budgetAlertsEnabled && bundle.budgets.monthlyLimit > 0) {
        const now = new Date();
        if (isSameMonth(safeParseDate(tx.dateTime), now)) {
          const newMonthly = summary.monthlyExpenses + tx.amount;
          if (newMonthly > bundle.budgets.monthlyLimit) {
            showToast(
              `${t.budgets.monthlyBudget} ${t.common.exceeded} (${formatCurrency(newMonthly)} / ${formatCurrency(
                bundle.budgets.monthlyLimit
              )})`,
              'warning'
            );
          }
        }
      }
    },
    [bundle, persistBundle, showToast, summary.monthlyExpenses, t]
  );

  const updateTransaction = useCallback(
    (id: string, input: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
      const nowIso = new Date().toISOString();
      const next: UserDataBundle = {
        ...bundle,
        transactions: bundle.transactions.map((tx) =>
          tx.id === id
            ? {
                ...tx,
                ...input,
                amount: Math.round(input.amount * 100) / 100,
                notes: input.notes.trim().slice(0, 300),
                updatedAt: nowIso,
              }
            : tx
        ),
        updatedAt: nowIso,
      };
      persistBundle(next);
      showToast(t.txModal.updatedSuccess, 'success');
    },
    [bundle, persistBundle, showToast, t]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      const next: UserDataBundle = {
        ...bundle,
        transactions: bundle.transactions.filter((tx) => tx.id !== id),
        updatedAt: new Date().toISOString(),
      };
      persistBundle(next);
      showToast(t.txModal.deletedSuccess, 'info');
    },
    [bundle, persistBundle, showToast, t]
  );

  const updateBudgets = useCallback(
    (nextBudgets: BudgetSettings) => {
      persistBundle({
        ...bundle,
        budgets: nextBudgets,
        updatedAt: new Date().toISOString(),
      });
      showToast(t.budgets.budgetSaved, 'success');
    },
    [bundle, persistBundle, showToast, t]
  );

  const updateReminders = useCallback(
    (nextReminders: ReminderSettings) => {
      persistBundle({
        ...bundle,
        reminders: nextReminders,
        updatedAt: new Date().toISOString(),
      });
      showToast(t.budgets.reminderSaved, 'success');
    },
    [bundle, persistBundle, showToast, t]
  );

  const setLanguage = useCallback(
    (lang: Language) => {
      const nextGlobal = { ...globalPrefs, language: lang };
      setGlobalPrefs(nextGlobal);
      writeJson(GLOBAL_PREFS_KEY, nextGlobal);
      if (currentAccount) {
        persistBundle({
          ...bundle,
          preferences: { ...bundle.preferences, language: lang },
          updatedAt: new Date().toISOString(),
        });
      }
    },
    [bundle, currentAccount, globalPrefs, persistBundle]
  );

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      const nextGlobal = { ...globalPrefs, theme: mode };
      setGlobalPrefs(nextGlobal);
      writeJson(GLOBAL_PREFS_KEY, nextGlobal);
      if (currentAccount) {
        persistBundle({
          ...bundle,
          preferences: { ...bundle.preferences, theme: mode },
          updatedAt: new Date().toISOString(),
        });
      }
    },
    [bundle, currentAccount, globalPrefs, persistBundle]
  );

  const loadSampleData = useCallback(() => {
    const sample = buildSampleData();
    persistBundle({
      ...bundle,
      transactions: sample.transactions,
      budgets: sample.budgets,
      updatedAt: new Date().toISOString(),
    });
    setDismissedAlertIds([]);
    showToast(t.common.loadSample + ' ✓', 'success');
  }, [bundle, persistBundle, showToast, t]);

  const restoreBackup = useCallback(
    (payload: BackupPayload, mode: 'merge' | 'replace') => {
      const nowIso = new Date().toISOString();
      if (mode === 'replace') {
        persistBundle({
          ...payload.data,
          preferences: {
            ...bundle.preferences,
            ...payload.data.preferences,
          },
          updatedAt: nowIso,
        });
      } else {
        const map = new Map<string, Transaction>();
        bundle.transactions.forEach((tx) => map.set(tx.id, tx));
        payload.data.transactions.forEach((tx) => map.set(tx.id, tx));
        persistBundle({
          ...bundle,
          transactions: Array.from(map.values()),
          budgets: {
            dailyLimit: payload.data.budgets.dailyLimit || bundle.budgets.dailyLimit,
            weeklyLimit: payload.data.budgets.weeklyLimit || bundle.budgets.weeklyLimit,
            monthlyLimit: payload.data.budgets.monthlyLimit || bundle.budgets.monthlyLimit,
            categoryLimits: {
              ...bundle.budgets.categoryLimits,
              ...payload.data.budgets.categoryLimits,
            },
          },
          updatedAt: nowIso,
        });
      }
      showToast(t.settings.restoreSuccess, 'success');
    },
    [bundle, persistBundle, showToast, t]
  );

  const clearAllData = useCallback(() => {
    persistBundle(createEmptyBundle(bundle.preferences));
    setDismissedAlertIds([]);
    showToast(t.settings.clearedSuccess, 'info');
  }, [bundle.preferences, persistBundle, showToast, t]);

  const value: AppContextValue = {
    accounts,
    currentAccount,
    isLocked,
    bundle,
    language,
    theme,
    t,
    summary,
    alerts,
    toasts,
    dismissedAlertIds,
    signUp,
    signIn,
    continueAsGuest,
    selectSavedAccount,
    signOut,
    changePassword,
    setPin,
    disablePin,
    verifyPin,
    lockApp,
    unlockApp,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    updateBudgets,
    updateReminders,
    setLanguage,
    setTheme,
    loadSampleData,
    restoreBackup,
    clearAllData,
    dismissAlert,
    showToast,
    dismissToast,
    sendBrowserNotification,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
