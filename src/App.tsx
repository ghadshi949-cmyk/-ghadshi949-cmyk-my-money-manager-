import React, { useState } from 'react';
import type { AppTab, Transaction, TransactionType } from './types';
import { AppProvider, useApp } from './context/AppContext';
import { AuthScreen } from './components/AuthScreen';
import { PinLockModal } from './components/PinLockModal';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { HistoryView } from './components/HistoryView';
import { BudgetsView } from './components/BudgetsView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { TransactionModal } from './components/TransactionModal';

const MoneyManagerShell: React.FC = () => {
  const { currentAccount, isLocked } = useApp();
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [txModalOpen, setTxModalOpen] = useState(false);
  const [txDefaultType, setTxDefaultType] = useState<TransactionType>('expense');
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  if (!currentAccount) {
    return <AuthScreen />;
  }

  if (isLocked) {
    return <PinLockModal mode="unlock" />;
  }

  const handleOpenAdd = (defaultType: TransactionType = 'expense') => {
    setEditingTx(null);
    setTxDefaultType(defaultType);
    setTxModalOpen(true);
  };

  const handleEditTransaction = (tx: Transaction) => {
    setEditingTx(tx);
    setTxDefaultType(tx.type);
    setTxModalOpen(true);
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab} onOpenAdd={handleOpenAdd}>
      {activeTab === 'dashboard' && (
        <DashboardView
          onOpenAdd={handleOpenAdd}
          onEditTransaction={handleEditTransaction}
          onNavigate={setActiveTab}
        />
      )}
      {activeTab === 'history' && (
        <HistoryView
          onOpenAdd={handleOpenAdd}
          onEditTransaction={handleEditTransaction}
        />
      )}
      {activeTab === 'budgets' && <BudgetsView />}
      {activeTab === 'reports' && <ReportsView />}
      {activeTab === 'settings' && <SettingsView />}

      <TransactionModal
        open={txModalOpen}
        defaultType={txDefaultType}
        editingTransaction={editingTx}
        onClose={() => {
          setTxModalOpen(false);
          setEditingTx(null);
        }}
      />
    </Layout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MoneyManagerShell />
    </AppProvider>
  );
}
