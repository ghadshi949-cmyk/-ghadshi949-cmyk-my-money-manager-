import {
  Utensils,
  Fuel,
  ShoppingBag,
  ShoppingCart,
  Home,
  Zap,
  Smartphone,
  HeartPulse,
  Film,
  GraduationCap,
  MoreHorizontal,
  Briefcase,
  Building2,
  Coins,
  Wallet,
  CreditCard,
  Banknote,
  Landmark,
  CircleEllipsis,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId, ExpenseCategory, IncomeCategory, PaymentMethod } from '../types';

export interface CategoryMeta {
  id: CategoryId;
  type: 'expense' | 'income';
  icon: LucideIcon;
  color: string;
  bgLight: string;
  bgDark: string;
}

export const EXPENSE_CATEGORIES: CategoryMeta[] = [
  { id: 'food_drinks', type: 'expense', icon: Utensils, color: '#EA580C', bgLight: 'bg-orange-50', bgDark: 'dark:bg-orange-950/40' },
  { id: 'petrol_transport', type: 'expense', icon: Fuel, color: '#0284C7', bgLight: 'bg-sky-50', bgDark: 'dark:bg-sky-950/40' },
  { id: 'shopping', type: 'expense', icon: ShoppingBag, color: '#9333EA', bgLight: 'bg-purple-50', bgDark: 'dark:bg-purple-950/40' },
  { id: 'groceries', type: 'expense', icon: ShoppingCart, color: '#16A34A', bgLight: 'bg-green-50', bgDark: 'dark:bg-green-950/40' },
  { id: 'home_expenses', type: 'expense', icon: Home, color: '#0F766E', bgLight: 'bg-teal-50', bgDark: 'dark:bg-teal-950/40' },
  { id: 'electricity_bills', type: 'expense', icon: Zap, color: '#D97706', bgLight: 'bg-amber-50', bgDark: 'dark:bg-amber-950/40' },
  { id: 'mobile_recharge', type: 'expense', icon: Smartphone, color: '#2563EB', bgLight: 'bg-blue-50', bgDark: 'dark:bg-blue-950/40' },
  { id: 'medical', type: 'expense', icon: HeartPulse, color: '#DC2626', bgLight: 'bg-red-50', bgDark: 'dark:bg-red-950/40' },
  { id: 'entertainment', type: 'expense', icon: Film, color: '#DB2777', bgLight: 'bg-pink-50', bgDark: 'dark:bg-pink-950/40' },
  { id: 'education', type: 'expense', icon: GraduationCap, color: '#4F46E5', bgLight: 'bg-indigo-50', bgDark: 'dark:bg-indigo-950/40' },
  { id: 'other_expense', type: 'expense', icon: MoreHorizontal, color: '#64748B', bgLight: 'bg-slate-100', bgDark: 'dark:bg-slate-800/70' },
];

export const INCOME_CATEGORIES: CategoryMeta[] = [
  { id: 'monthly_salary', type: 'income', icon: Briefcase, color: '#059669', bgLight: 'bg-emerald-50', bgDark: 'dark:bg-emerald-950/40' },
  { id: 'business_income', type: 'income', icon: Building2, color: '#0D9488', bgLight: 'bg-teal-50', bgDark: 'dark:bg-teal-950/40' },
  { id: 'extra_income', type: 'income', icon: Coins, color: '#16A34A', bgLight: 'bg-green-50', bgDark: 'dark:bg-green-950/40' },
  { id: 'other_income', type: 'income', icon: Wallet, color: '#0284C7', bgLight: 'bg-sky-50', bgDark: 'dark:bg-sky-950/40' },
];

export const ALL_CATEGORIES: CategoryMeta[] = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = ALL_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);

export const EXPENSE_CATEGORY_IDS: ExpenseCategory[] = EXPENSE_CATEGORIES.map((c) => c.id as ExpenseCategory);
export const INCOME_CATEGORY_IDS: IncomeCategory[] = INCOME_CATEGORIES.map((c) => c.id as IncomeCategory);

export const PAYMENT_METHODS: { id: PaymentMethod; icon: LucideIcon }[] = [
  { id: 'upi', icon: Smartphone },
  { id: 'cash', icon: Banknote },
  { id: 'card', icon: CreditCard },
  { id: 'bank_transfer', icon: Landmark },
  { id: 'other', icon: CircleEllipsis },
];

export const QUICK_AMOUNTS = [50, 100, 200, 500, 1000, 2000];
