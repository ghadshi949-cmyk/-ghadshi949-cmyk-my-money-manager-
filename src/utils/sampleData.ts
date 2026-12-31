import { subDays, subMonths } from 'date-fns';
import type { BudgetSettings, Transaction } from '../types';
import { generateId } from './crypto';
import { getLocalDateTimeInputValue } from './format';

export function buildSampleData(): { transactions: Transaction[]; budgets: BudgetSettings } {
  const now = new Date();
  const makeDate = (daysAgo: number, hour = 10, min = 30) => {
    const d = subDays(now, daysAgo);
    d.setHours(hour, min, 0, 0);
    return getLocalDateTimeInputValue(d);
  };
  const makeMonthDate = (monthsAgo: number, day: number, hour = 10, min = 0) => {
    const d = subMonths(now, monthsAgo);
    d.setDate(Math.min(day, 28));
    d.setHours(hour, min, 0, 0);
    return getLocalDateTimeInputValue(d);
  };

  const created = now.toISOString();
  const txs: Transaction[] = [
    // Current month income & expenses
    { id: generateId('tx'), type: 'income', amount: 52000, category: 'monthly_salary', dateTime: makeMonthDate(0, 1, 9, 30), paymentMethod: 'bank_transfer', notes: 'Monthly salary credit', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'income', amount: 4500, category: 'extra_income', dateTime: makeDaysAgoSafe(4, 15, 0), paymentMethod: 'upi', notes: 'Freelance consultation', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 180, category: 'food_drinks', dateTime: makeDate(0, 9, 15), paymentMethod: 'upi', notes: 'Breakfast & chai', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 650, category: 'petrol_transport', dateTime: makeDate(0, 11, 20), paymentMethod: 'upi', notes: 'Bike petrol refill', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 1240, category: 'groceries', dateTime: makeDate(1, 18, 45), paymentMethod: 'upi', notes: 'Weekly vegetables & grains', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 499, category: 'mobile_recharge', dateTime: makeDate(2, 13, 10), paymentMethod: 'upi', notes: 'Monthly mobile plan', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 2150, category: 'electricity_bills', dateTime: makeDate(3, 16, 0), paymentMethod: 'bank_transfer', notes: 'Home electricity bill', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 1890, category: 'shopping', dateTime: makeDate(4, 19, 30), paymentMethod: 'card', notes: 'New footwear & shirt', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 9500, category: 'home_expenses', dateTime: makeDate(5, 10, 0), paymentMethod: 'bank_transfer', notes: 'Monthly house rent', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 720, category: 'medical', dateTime: makeDate(6, 17, 25), paymentMethod: 'cash', notes: 'Pharmacy medicines', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 540, category: 'entertainment', dateTime: makeDate(7, 20, 15), paymentMethod: 'upi', notes: 'Movie tickets', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 1500, category: 'education', dateTime: makeDate(9, 12, 0), paymentMethod: 'upi', notes: 'Online skill course', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 420, category: 'food_drinks', dateTime: makeDate(11, 14, 10), paymentMethod: 'upi', notes: 'Lunch with friends', createdAt: created, updatedAt: created },
    // Last month
    { id: generateId('tx'), type: 'income', amount: 52000, category: 'monthly_salary', dateTime: makeMonthDate(1, 1, 9, 30), paymentMethod: 'bank_transfer', notes: 'Monthly salary credit', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'income', amount: 6000, category: 'business_income', dateTime: makeMonthDate(1, 14, 16, 0), paymentMethod: 'upi', notes: 'Side project delivery', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 9500, category: 'home_expenses', dateTime: makeMonthDate(1, 3, 10, 0), paymentMethod: 'bank_transfer', notes: 'Monthly house rent', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 4200, category: 'groceries', dateTime: makeMonthDate(1, 7, 18, 0), paymentMethod: 'upi', notes: 'Monthly kirana', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 2450, category: 'electricity_bills', dateTime: makeMonthDate(1, 10, 11, 0), paymentMethod: 'upi', notes: 'Electricity bill', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 2600, category: 'petrol_transport', dateTime: makeMonthDate(1, 15, 19, 0), paymentMethod: 'upi', notes: 'Fuel & commute', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 3400, category: 'shopping', dateTime: makeMonthDate(1, 20, 17, 30), paymentMethod: 'card', notes: 'Festival shopping', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 1900, category: 'food_drinks', dateTime: makeMonthDate(1, 23, 21, 0), paymentMethod: 'upi', notes: 'Family dinner', createdAt: created, updatedAt: created },
    // 2 months ago
    { id: generateId('tx'), type: 'income', amount: 50000, category: 'monthly_salary', dateTime: makeMonthDate(2, 1, 9, 30), paymentMethod: 'bank_transfer', notes: 'Monthly salary credit', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 9500, category: 'home_expenses', dateTime: makeMonthDate(2, 3, 10, 0), paymentMethod: 'bank_transfer', notes: 'Monthly house rent', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 3900, category: 'groceries', dateTime: makeMonthDate(2, 8, 18, 0), paymentMethod: 'cash', notes: 'Monthly groceries', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 2200, category: 'electricity_bills', dateTime: makeMonthDate(2, 12, 11, 0), paymentMethod: 'upi', notes: 'Electricity bill', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 2800, category: 'medical', dateTime: makeMonthDate(2, 18, 14, 0), paymentMethod: 'card', notes: 'Dental checkup', createdAt: created, updatedAt: created },
    // 3 months ago
    { id: generateId('tx'), type: 'income', amount: 50000, category: 'monthly_salary', dateTime: makeMonthDate(3, 1, 9, 30), paymentMethod: 'bank_transfer', notes: 'Monthly salary credit', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 9500, category: 'home_expenses', dateTime: makeMonthDate(3, 3, 10, 0), paymentMethod: 'bank_transfer', notes: 'Monthly house rent', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 4600, category: 'groceries', dateTime: makeMonthDate(3, 9, 17, 0), paymentMethod: 'upi', notes: 'Monthly kirana', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 3100, category: 'petrol_transport', dateTime: makeMonthDate(3, 16, 12, 0), paymentMethod: 'upi', notes: 'Travel & petrol', createdAt: created, updatedAt: created },
    { id: generateId('tx'), type: 'expense', amount: 2100, category: 'food_drinks', dateTime: makeMonthDate(3, 21, 20, 0), paymentMethod: 'upi', notes: 'Dining & snacks', createdAt: created, updatedAt: created },
  ];

  function makeDaysAgoSafe(daysAgo: number, hour: number, min: number) {
    const d = subDays(now, daysAgo);
    if (d.getMonth() !== now.getMonth()) {
      const m = new Date(now.getFullYear(), now.getMonth(), 1, hour, min);
      return getLocalDateTimeInputValue(m);
    }
    d.setHours(hour, min, 0, 0);
    return getLocalDateTimeInputValue(d);
  }

  const budgets: BudgetSettings = {
    dailyLimit: 1000,
    weeklyLimit: 7000,
    monthlyLimit: 30000,
    categoryLimits: {
      food_drinks: 2500,
      petrol_transport: 3000,
      groceries: 5000,
      shopping: 2500,
      home_expenses: 10000,
      electricity_bills: 2500,
      mobile_recharge: 600,
      medical: 2000,
      entertainment: 1500,
      education: 2000,
    },
  };

  return { transactions: txs, budgets };
}
