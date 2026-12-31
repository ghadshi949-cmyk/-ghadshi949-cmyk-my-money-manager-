export type TransactionType = 'expense' | 'income';

export type ExpenseCategory =
  | 'food_drinks'
  | 'petrol_transport'
  | 'shopping'
  | 'groceries'
  | 'home_expenses'
  | 'electricity_bills'
  | 'mobile_recharge'
  | 'medical'
  | 'entertainment'
  | 'education'
  | 'other_expense';

export type IncomeCategory =
  | 'monthly_salary'
  | 'business_income'
  | 'extra_income'
  | 'other_income';

export type CategoryId = ExpenseCategory | IncomeCategory;

export type PaymentMethod = 'upi' | 'cash' | 'card' | 'bank_transfer' | 'other';

export type Language = 'en' | 'mr' | 'hi';

export type ThemeMode = 'light' | 'dark';

export type AppTab = 'dashboard' | 'history' | 'budgets' | 'reports' | 'settings';

export type ReportPeriod = 'weekly' | 'monthly' | 'yearly';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: CategoryId;
  dateTime: string; // ISO string or YYYY-MM-DDTHH:mm
  paymentMethod: PaymentMethod;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface BudgetSettings {
  dailyLimit: number;
  weeklyLimit: number;
  monthlyLimit: number;
  categoryLimits: Partial<Record<ExpenseCategory, number>>;
}

export interface ReminderSettings {
  dailyReminderEnabled: boolean;
  dailyReminderTime: string; // HH:mm
  dailyReminderMessage: string;
  budgetAlertsEnabled: boolean;
  alertThresholdPercent: number; // e.g., 80
  lastNotifiedDate?: string;
}

export interface UserPreferences {
  language: Language;
  theme: ThemeMode;
  currencySymbol: string;
}

export interface HashedSecret {
  hash: string;
  salt: string;
  iterations: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  isGuest?: boolean;
  password?: HashedSecret;
  pin?: HashedSecret | null;
  createdAt: string;
}

export interface UserDataBundle {
  version: number;
  transactions: Transaction[];
  budgets: BudgetSettings;
  reminders: ReminderSettings;
  preferences: UserPreferences;
  updatedAt: string;
}

export interface BudgetAlert {
  id: string;
  severity: 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  category?: ExpenseCategory;
  percentUsed?: number;
  spent?: number;
  limit?: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

export interface BackupPayload {
  app: 'MY_MONEY_MANAGER';
  version: number;
  exportedAt: string;
  accountName: string;
  data: UserDataBundle;
}
