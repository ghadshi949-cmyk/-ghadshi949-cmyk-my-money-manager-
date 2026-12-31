import type { CategoryId, Language, PaymentMethod } from '../types';

export interface TranslationStrings {
  appName: string;
  tagline: string;
  nav: {
    dashboard: string;
    history: string;
    add: string;
    budgets: string;
    reports: string;
    settings: string;
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    close: string;
    confirm: string;
    reset: string;
    clear: string;
    all: string;
    expense: string;
    income: string;
    savings: string;
    balance: string;
    amount: string;
    category: string;
    dateAndTime: string;
    paymentMethod: string;
    notes: string;
    today: string;
    yesterday: string;
    thisMonth: string;
    lastMonth: string;
    thisWeek: string;
    allTime: string;
    search: string;
    filter: string;
    apply: string;
    loading: string;
    noData: string;
    viewAll: string;
    onTrack: string;
    nearLimit: string;
    exceeded: string;
    notSet: string;
    remaining: string;
    spent: string;
    limit: string;
    transactions: string;
    loadSample: string;
    offlineBanner: string;
    installApp: string;
  };
  categories: Record<CategoryId, string>;
  paymentMethods: Record<PaymentMethod, string>;
  auth: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    signIn: string;
    createAccount: string;
    continueGuest: string;
    guestNote: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    password: string;
    passwordPlaceholder: string;
    confirmPassword: string;
    switchAccount: string;
    localStorageNotice: string;
    errorRequired: string;
    errorInvalidEmail: string;
    errorShortPassword: string;
    errorPasswordMismatch: string;
    errorAccountExists: string;
    errorInvalidCredentials: string;
    existingAccounts: string;
  };
  pin: {
    enterPin: string;
    setPin: string;
    confirmPin: string;
    wrongPin: string;
    pinMismatch: string;
    pinEnabled: string;
    pinDisabled: string;
    lockNow: string;
    unlockWithPassword: string;
    useSignOut: string;
    enterDigitsHint: string;
    changePin: string;
    disablePin: string;
    setupPinTitle: string;
  };
  dashboard: {
    greetingMorning: string;
    greetingAfternoon: string;
    greetingEvening: string;
    availableBalance: string;
    totalIncome: string;
    totalExpenses: string;
    todaysExpenses: string;
    monthlyExpenses: string;
    totalSavings: string;
    savingsRate: string;
    addExpense: string;
    addIncome: string;
    cashflowChartTitle: string;
    cashflowChartSub: string;
    categoryBreakdownTitle: string;
    categoryBreakdownSub: string;
    dailyTrendTitle: string;
    dailyTrendSub: string;
    recentTransactions: string;
    emptyTitle: string;
    emptyDesc: string;
    alertsHeading: string;
    monthlyBudgetStatus: string;
    ofBudgetUsed: string;
    noExpensesYet: string;
  };
  txModal: {
    addExpenseTitle: string;
    addIncomeTitle: string;
    editExpenseTitle: string;
    editIncomeTitle: string;
    quickAmounts: string;
    notesPlaceholder: string;
    selectCategory: string;
    saveTransaction: string;
    updateTransaction: string;
    errorAmount: string;
    savedSuccess: string;
    updatedSuccess: string;
    deletedSuccess: string;
    deleteConfirmTitle: string;
    deleteConfirmMsg: string;
  };
  history: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    fromDate: string;
    toDate: string;
    minAmount: string;
    maxAmount: string;
    sortBy: string;
    sortNewest: string;
    sortOldest: string;
    sortHighest: string;
    sortLowest: string;
    filteredIncome: string;
    filteredExpense: string;
    filteredNet: string;
    showingCount: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
    moreFilters: string;
  };
  budgets: {
    title: string;
    subtitle: string;
    tabBudgets: string;
    tabReminders: string;
    overallTitle: string;
    dailyBudget: string;
    weeklyBudget: string;
    monthlyBudget: string;
    categoryBudgetsTitle: string;
    categoryBudgetsSub: string;
    editLimit: string;
    saveLimit: string;
    budgetSaved: string;
    setBudgetPrompt: string;
    spentOf: string;
    overBy: string;
    leftToSpend: string;
    remindersTitle: string;
    dailyReminder: string;
    dailyReminderDesc: string;
    reminderTime: string;
    reminderMessage: string;
    reminderDefaultMsg: string;
    budgetAlerts: string;
    budgetAlertsDesc: string;
    alertThreshold: string;
    testReminder: string;
    browserPermGranted: string;
    browserPermHint: string;
    requestPermission: string;
    activeAlerts: string;
    noActiveAlerts: string;
    reminderSaved: string;
    todayReminderBannerTitle: string;
    todayReminderBannerDesc: string;
    logNow: string;
  };
  reports: {
    title: string;
    subtitle: string;
    weekly: string;
    monthly: string;
    yearly: string;
    exportPdf: string;
    exportExcel: string;
    exportSuccessPdf: string;
    exportSuccessExcel: string;
    exportNoData: string;
    totalIncome: string;
    totalExpenses: string;
    netSavings: string;
    savingsRate: string;
    highestCategory: string;
    none: string;
    comparisonTitle: string;
    vsPreviousMonth: string;
    previousMonth: string;
    selectedMonth: string;
    trendTitle: string;
    breakdownTitle: string;
    txCount: string;
    share: string;
    noDataPeriod: string;
    changeLabel: string;
  };
  settings: {
    title: string;
    subtitle: string;
    accountSection: string;
    signedInAs: string;
    localGuest: string;
    signOut: string;
    appearanceSection: string;
    language: string;
    theme: string;
    lightMode: string;
    darkMode: string;
    securitySection: string;
    appLockPin: string;
    appLockDesc: string;
    changePassword: string;
    currentPassword: string;
    newPassword: string;
    passwordUpdated: string;
    dataSection: string;
    exportBackup: string;
    exportBackupDesc: string;
    importBackup: string;
    importBackupDesc: string;
    backupExported: string;
    restorePreviewTitle: string;
    restoreMerge: string;
    restoreReplace: string;
    restoreSuccess: string;
    restoreError: string;
    recordsFound: string;
    clearAllData: string;
    clearAllDesc: string;
    clearConfirmTitle: string;
    clearConfirmMsg: string;
    clearedSuccess: string;
    installSection: string;
    installDesc: string;
    alreadyInstalled: string;
    storageNote: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  en: {
    appName: 'MY MONEY MANAGER',
    tagline: 'माझा पैसा, माझा हिशोब!',
    nav: {
      dashboard: 'Home',
      history: 'History',
      add: 'Add',
      budgets: 'Budgets',
      reports: 'Reports',
      settings: 'Settings',
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      confirm: 'Confirm',
      reset: 'Reset',
      clear: 'Clear',
      all: 'All',
      expense: 'Expense',
      income: 'Income',
      savings: 'Savings',
      balance: 'Balance',
      amount: 'Amount',
      category: 'Category',
      dateAndTime: 'Date & Time',
      paymentMethod: 'Payment Method',
      notes: 'Description / Notes',
      today: 'Today',
      yesterday: 'Yesterday',
      thisMonth: 'This Month',
      lastMonth: 'Last Month',
      thisWeek: 'This Week',
      allTime: 'All Time',
      search: 'Search',
      filter: 'Filter',
      apply: 'Apply',
      loading: 'Loading...',
      noData: 'No data available',
      viewAll: 'View All',
      onTrack: 'On Track',
      nearLimit: 'Near Limit',
      exceeded: 'Exceeded',
      notSet: 'Not Set',
      remaining: 'Remaining',
      spent: 'Spent',
      limit: 'Limit',
      transactions: 'Transactions',
      loadSample: 'Load Sample Data',
      offlineBanner: 'Offline mode — your records are saved on this device.',
      installApp: 'Install App',
    },
    categories: {
      food_drinks: 'Food & Drinks',
      petrol_transport: 'Petrol & Transportation',
      shopping: 'Shopping',
      groceries: 'Groceries',
      home_expenses: 'Home Expenses',
      electricity_bills: 'Electricity Bills',
      mobile_recharge: 'Mobile Recharge',
      medical: 'Medical Expenses',
      entertainment: 'Entertainment',
      education: 'Education',
      other_expense: 'Other Expenses',
      monthly_salary: 'Monthly Salary',
      business_income: 'Business Income',
      extra_income: 'Extra Income',
      other_income: 'Other Income',
    },
    paymentMethods: {
      upi: 'UPI',
      cash: 'Cash',
      card: 'Card',
      bank_transfer: 'Bank Transfer',
      other: 'Other',
    },
    auth: {
      welcomeTitle: 'Track every rupee, effortlessly',
      welcomeSubtitle: 'Simple personal finance tracking with budgets, reports, and reminders.',
      signIn: 'Sign In',
      createAccount: 'Create Account',
      continueGuest: 'Continue on This Device',
      guestNote: 'Start right away with no sign-up required.',
      name: 'Full Name',
      namePlaceholder: 'e.g. Rajesh Kulkarni',
      email: 'Email Address',
      emailPlaceholder: 'name@example.com',
      password: 'Password',
      passwordPlaceholder: 'At least 6 characters',
      confirmPassword: 'Confirm Password',
      switchAccount: 'Switch Account',
      localStorageNotice: 'Your accounts and financial records are stored privately in this browser with salted password hashing. Use JSON Backup in Settings to move data between devices.',
      errorRequired: 'Please fill in all required fields.',
      errorInvalidEmail: 'Please enter a valid email address.',
      errorShortPassword: 'Password must be at least 6 characters.',
      errorPasswordMismatch: 'Passwords do not match.',
      errorAccountExists: 'An account with this email already exists on this device.',
      errorInvalidCredentials: 'Incorrect email or password.',
      existingAccounts: 'Saved accounts on this device',
    },
    pin: {
      enterPin: 'Enter 4-Digit PIN',
      setPin: 'Set New 4-Digit PIN',
      confirmPin: 'Confirm 4-Digit PIN',
      wrongPin: 'Incorrect PIN. Please try again.',
      pinMismatch: 'PINs did not match. Try again.',
      pinEnabled: 'App lock PIN enabled.',
      pinDisabled: 'App lock PIN disabled.',
      lockNow: 'Lock App',
      unlockWithPassword: 'Use Password',
      useSignOut: 'Sign Out',
      enterDigitsHint: 'Your money manager is locked for privacy.',
      changePin: 'Change PIN',
      disablePin: 'Disable PIN',
      setupPinTitle: 'Protect Your Records',
    },
    dashboard: {
      greetingMorning: 'Good Morning',
      greetingAfternoon: 'Good Afternoon',
      greetingEvening: 'Good Evening',
      availableBalance: 'Available Balance',
      totalIncome: 'Total Income',
      totalExpenses: 'Total Expenses',
      todaysExpenses: "Today's Expenses",
      monthlyExpenses: 'Monthly Expenses',
      totalSavings: 'Total Savings',
      savingsRate: 'Savings Rate',
      addExpense: 'Add Expense',
      addIncome: 'Add Income',
      cashflowChartTitle: 'Income vs Expenses',
      cashflowChartSub: 'Last 6 months overview',
      categoryBreakdownTitle: 'Spending by Category',
      categoryBreakdownSub: 'Current month breakdown',
      dailyTrendTitle: 'Daily Spending Trend',
      dailyTrendSub: 'Last 14 days',
      recentTransactions: 'Recent Transactions',
      emptyTitle: 'Start tracking your money',
      emptyDesc: 'Add your first income or expense to see live balances, charts, and monthly insights.',
      alertsHeading: 'Budget & Reminder Alerts',
      monthlyBudgetStatus: 'Monthly Budget',
      ofBudgetUsed: 'used',
      noExpensesYet: 'No expenses recorded this month yet.',
    },
    txModal: {
      addExpenseTitle: 'Add Expense',
      addIncomeTitle: 'Add Income',
      editExpenseTitle: 'Edit Expense',
      editIncomeTitle: 'Edit Income',
      quickAmounts: 'Quick Add',
      notesPlaceholder: 'e.g. Morning tea, petrol refill, monthly rent...',
      selectCategory: 'Choose Category',
      saveTransaction: 'Save Entry',
      updateTransaction: 'Update Entry',
      errorAmount: 'Please enter a valid amount greater than 0.',
      savedSuccess: 'Transaction saved.',
      updatedSuccess: 'Transaction updated.',
      deletedSuccess: 'Transaction deleted.',
      deleteConfirmTitle: 'Delete transaction?',
      deleteConfirmMsg: 'This will permanently remove the entry and recalculate your balances.',
    },
    history: {
      title: 'Transaction History',
      subtitle: 'Search, filter, edit, and manage all income and expenses.',
      searchPlaceholder: 'Search notes, category, payment method...',
      allCategories: 'All Categories',
      fromDate: 'From Date',
      toDate: 'To Date',
      minAmount: 'Min Amount (₹)',
      maxAmount: 'Max Amount (₹)',
      sortBy: 'Sort By',
      sortNewest: 'Newest First',
      sortOldest: 'Oldest First',
      sortHighest: 'Highest Amount',
      sortLowest: 'Lowest Amount',
      filteredIncome: 'Income',
      filteredExpense: 'Expenses',
      filteredNet: 'Net',
      showingCount: 'entries',
      emptyTitle: 'No matching transactions',
      emptyDesc: 'Try adjusting your search or filters, or add a new entry.',
      resetFilters: 'Reset Filters',
      moreFilters: 'Filters',
    },
    budgets: {
      title: 'Budgets & Reminders',
      subtitle: 'Plan your spending limits and stay informed with smart alerts.',
      tabBudgets: 'Budgets',
      tabReminders: 'Reminders',
      overallTitle: 'Overall Spending Limits',
      dailyBudget: 'Daily Budget',
      weeklyBudget: 'Weekly Budget',
      monthlyBudget: 'Monthly Budget',
      categoryBudgetsTitle: 'Category-Wise Monthly Limits',
      categoryBudgetsSub: 'Set targets for individual categories to avoid overspending.',
      editLimit: 'Edit',
      saveLimit: 'Save',
      budgetSaved: 'Budget limit updated.',
      setBudgetPrompt: 'Tap edit to set a limit',
      spentOf: 'of',
      overBy: 'Over by',
      leftToSpend: 'left',
      remindersTitle: 'Smart Reminders & Alerts',
      dailyReminder: 'Daily Expense Entry Reminder',
      dailyReminderDesc: 'Get reminded to record your day’s expenses before sleeping.',
      reminderTime: 'Reminder Time',
      reminderMessage: 'Reminder Note',
      reminderDefaultMsg: 'Don’t forget to log today’s expenses in MY MONEY MANAGER!',
      budgetAlerts: 'Budget Exceed Alerts',
      budgetAlertsDesc: 'Show warnings when your spending nears or crosses any budget limit.',
      alertThreshold: 'Warning Threshold (%)',
      testReminder: 'Test Reminder',
      browserPermGranted: 'Browser notifications enabled.',
      browserPermHint: 'Enable browser notifications to receive alerts even when switched tabs.',
      requestPermission: 'Enable Notifications',
      activeAlerts: 'Active Alerts',
      noActiveAlerts: 'All budgets are comfortably within limit.',
      reminderSaved: 'Reminder settings saved.',
      todayReminderBannerTitle: 'Daily Expense Reminder',
      todayReminderBannerDesc: 'You haven’t logged any expenses today yet.',
      logNow: 'Log Expense',
    },
    reports: {
      title: 'Financial Reports',
      subtitle: 'Analyze your income, expenses, savings, and spending trends.',
      weekly: 'Weekly',
      monthly: 'Monthly',
      yearly: 'Yearly',
      exportPdf: 'Export PDF',
      exportExcel: 'Export Excel',
      exportSuccessPdf: 'PDF report downloaded.',
      exportSuccessExcel: 'Excel report downloaded.',
      exportNoData: 'No transactions in this period to export.',
      totalIncome: 'Total Income',
      totalExpenses: 'Total Expenses',
      netSavings: 'Net Savings',
      savingsRate: 'Savings Rate',
      highestCategory: 'Highest Spending Category',
      none: 'None',
      comparisonTitle: 'Month-to-Month Comparison',
      vsPreviousMonth: 'vs previous month',
      previousMonth: 'Previous Month',
      selectedMonth: 'Selected Month',
      trendTitle: 'Income & Expense Trend',
      breakdownTitle: 'Category Breakdown',
      txCount: 'entries',
      share: 'Share',
      noDataPeriod: 'No transactions recorded for this period.',
      changeLabel: 'Change',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Manage language, theme, security, and backups.',
      accountSection: 'Account',
      signedInAs: 'Signed in as',
      localGuest: 'Local Device Profile',
      signOut: 'Sign Out',
      appearanceSection: 'Language & Appearance',
      language: 'App Language',
      theme: 'Theme Mode',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      securitySection: 'Security',
      appLockPin: '4-Digit PIN Lock',
      appLockDesc: 'Require a PIN code whenever the app opens.',
      changePassword: 'Change Password',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      passwordUpdated: 'Password updated successfully.',
      dataSection: 'Backup & Restore',
      exportBackup: 'Download JSON Backup',
      exportBackupDesc: 'Save a full copy of your transactions, budgets, and preferences.',
      importBackup: 'Restore from Backup',
      importBackupDesc: 'Import a previously saved JSON backup file.',
      backupExported: 'Backup file downloaded.',
      restorePreviewTitle: 'Restore Backup Preview',
      restoreMerge: 'Merge with Current Data',
      restoreReplace: 'Replace All Current Data',
      restoreSuccess: 'Backup restored successfully.',
      restoreError: 'Invalid backup file. Please choose a valid MY MONEY MANAGER backup.',
      recordsFound: 'transactions found in backup',
      clearAllData: 'Clear All Financial Data',
      clearAllDesc: 'Remove all transactions and reset budgets for this account.',
      clearConfirmTitle: 'Clear all records?',
      clearConfirmMsg: 'This action cannot be undone. Consider downloading a JSON backup first.',
      clearedSuccess: 'All financial records cleared.',
      installSection: 'Android / Home Screen App',
      installDesc: 'Install MY MONEY MANAGER for quick one-tap access and offline use.',
      alreadyInstalled: 'App is installed on this device.',
      storageNote: 'Data is saved privately on this device. Export backups regularly to keep an extra copy.',
    },
  },

  mr: {
    appName: 'MY MONEY MANAGER',
    tagline: 'माझा पैसा, माझा हिशोब!',
    nav: {
      dashboard: 'मुख्य',
      history: 'व्यवहार',
      add: 'नोंदवा',
      budgets: 'बजेट',
      reports: 'अहवाल',
      settings: 'सेटिंग्ज',
    },
    common: {
      save: 'जतन करा',
      cancel: 'रद्द करा',
      delete: 'हटवा',
      edit: 'संपादित करा',
      close: 'बंद करा',
      confirm: 'निश्चित करा',
      reset: 'रीसेट करा',
      clear: 'साफ करा',
      all: 'सर्व',
      expense: 'खर्च',
      income: 'उत्पन्न',
      savings: 'बचत',
      balance: 'शिल्लक',
      amount: 'रक्कम',
      category: 'श्रेणी',
      dateAndTime: 'तारीख आणि वेळ',
      paymentMethod: 'पेमेंट पद्धत',
      notes: 'तपशील / टीप',
      today: 'आज',
      yesterday: 'काल',
      thisMonth: 'हा महिना',
      lastMonth: 'मागील महिना',
      thisWeek: 'हा आठवडा',
      allTime: 'सर्व कालावधी',
      search: 'शोधा',
      filter: 'फिल्टर',
      apply: 'लागू करा',
      loading: 'लोड होत आहे...',
      noData: 'माहिती उपलब्ध नाही',
      viewAll: 'सर्व पहा',
      onTrack: 'योग्य मर्यादेत',
      nearLimit: 'मर्यादेजवळ',
      exceeded: 'मर्यादा ओलांडली',
      notSet: 'सेट नाही',
      remaining: 'उर्वरित',
      spent: 'खर्च झाला',
      limit: 'मर्यादा',
      transactions: 'व्यवहार',
      loadSample: 'नमुना माहिती लोड करा',
      offlineBanner: 'ऑफलाइन मोड — तुमची माहिती या डिव्हाइसवर सुरक्षित जतन आहे.',
      installApp: 'अॅप इन्स्टॉल करा',
    },
    categories: {
      food_drinks: 'जेवण व पेय',
      petrol_transport: 'पेट्रोल व प्रवास',
      shopping: 'खरेदी',
      groceries: 'किराणा',
      home_expenses: 'घरखर्च',
      electricity_bills: 'वीज बिल',
      mobile_recharge: 'मोबाईल रिचार्ज',
      medical: 'वैद्यकीय खर्च',
      entertainment: 'मनोरंजन',
      education: 'शिक्षण',
      other_expense: 'इतर खर्च',
      monthly_salary: 'मासिक पगार',
      business_income: 'व्यवसाय उत्पन्न',
      extra_income: 'अतिरिक्त उत्पन्न',
      other_income: 'इतर उत्पन्न',
    },
    paymentMethods: {
      upi: 'UPI / फोनपे / जीपे',
      cash: 'रोख (Cash)',
      card: 'कार्ड (Card)',
      bank_transfer: 'बँक ट्रान्सफर',
      other: 'इतर',
    },
    auth: {
      welcomeTitle: 'प्रत्येक रुपयाचा अचूक हिशोब',
      welcomeSubtitle: 'दैनिक उत्पन्न, खर्च, बचत आणि बजेटचे सोपे व्यवस्थापन.',
      signIn: 'लॉगिन करा',
      createAccount: 'नवीन खाते बनवा',
      continueGuest: 'या डिव्हाइसवर थेट सुरू करा',
      guestNote: 'साइन-अप न करता लगेच वापर सुरू करा.',
      name: 'पूर्ण नाव',
      namePlaceholder: 'उदा. राजेश कुलकर्णी',
      email: 'ईमेल पत्ता',
      emailPlaceholder: 'name@example.com',
      password: 'पासवर्ड',
      passwordPlaceholder: 'किमान ६ अक्षरे',
      confirmPassword: 'पासवर्डची खात्री करा',
      switchAccount: 'खाते बदला',
      localStorageNotice: 'तुमची खाती आणि आर्थिक माहिती या ब्राउझरमध्ये एन्क्रिप्टेड पासवर्डसह सुरक्षित जतन केली जाते. इतर डिव्हाइसवर घेण्यासाठी सेटिंग्जमधून बॅकअप डाउनलोड करा.',
      errorRequired: 'कृपया सर्व आवश्यक माहिती भरा.',
      errorInvalidEmail: 'कृपया योग्य ईमेल पत्ता टाका.',
      errorShortPassword: 'पासवर्ड किमान ६ अक्षरांचा असावा.',
      errorPasswordMismatch: 'दोन्ही पासवर्ड जुळत नाहीत.',
      errorAccountExists: 'या ईमेलचे खाते आधीच उपलब्ध आहे.',
      errorInvalidCredentials: 'ईमेल किंवा पासवर्ड चुकीचा आहे.',
      existingAccounts: 'या डिव्हाइसवरील खाती',
    },
    pin: {
      enterPin: '४-अंकी पिन टाका',
      setPin: 'नवीन ४-अंकी पिन सेट करा',
      confirmPin: 'पिनची खात्री करा',
      wrongPin: 'चुकीचा पिन. पुन्हा प्रयत्न करा.',
      pinMismatch: 'पिन जुळला नाही. पुन्हा प्रयत्न करा.',
      pinEnabled: 'अॅप लॉक पिन सुरू केला.',
      pinDisabled: 'अॅप लॉक पिन बंद केला.',
      lockNow: 'अॅप लॉक करा',
      unlockWithPassword: 'पासवर्ड वापरा',
      useSignOut: 'बाहेर पडा',
      enterDigitsHint: 'सुरक्षेसाठी अॅप लॉक केले आहे.',
      changePin: 'पिन बदला',
      disablePin: 'पिन बंद करा',
      setupPinTitle: 'तुमच्या माहितीची सुरक्षा',
    },
    dashboard: {
      greetingMorning: 'शुभ सकाळ',
      greetingAfternoon: 'शुभ दुपार',
      greetingEvening: 'शुभ संध्याकाळ',
      availableBalance: 'उपलब्ध शिल्लक',
      totalIncome: 'एकूण उत्पन्न',
      totalExpenses: 'एकूण खर्च',
      todaysExpenses: 'आजचा खर्च',
      monthlyExpenses: 'मासिक खर्च',
      totalSavings: 'एकूण बचत',
      savingsRate: 'बचत दर',
      addExpense: 'खर्च नोंदवा',
      addIncome: 'उत्पन्न नोंदवा',
      cashflowChartTitle: 'उत्पन्न विरुद्ध खर्च',
      cashflowChartSub: 'मागील ६ महिन्यांचा आढावा',
      categoryBreakdownTitle: 'श्रेणीनुसार खर्च',
      categoryBreakdownSub: 'या महिन्याचे वितरण',
      dailyTrendTitle: 'दैनंदिन खर्चाचा कल',
      dailyTrendSub: 'मागील १४ दिवस',
      recentTransactions: 'अलीकडील व्यवहार',
      emptyTitle: 'तुमचा हिशोब सुरू करा',
      emptyDesc: 'तुमची शिल्लक, चार्ट आणि बचत पाहण्यासाठी पहिले उत्पन्न किंवा खर्च नोंदवा.',
      alertsHeading: 'बजेट आणि स्मरणपत्र सूचना',
      monthlyBudgetStatus: 'मासिक बजेट',
      ofBudgetUsed: 'वापरले',
      noExpensesYet: 'या महिन्यात अद्याप खर्च नोंदवलेला नाही.',
    },
    txModal: {
      addExpenseTitle: 'खर्च नोंदवा',
      addIncomeTitle: 'उत्पन्न नोंदवा',
      editExpenseTitle: 'खर्च संपादित करा',
      editIncomeTitle: 'उत्पन्न संपादित करा',
      quickAmounts: 'झटपट रक्कम',
      notesPlaceholder: 'उदा. चहा-नाश्ता, पेट्रोल, घरभाडे...',
      selectCategory: 'श्रेणी निवडा',
      saveTransaction: 'नोंद जतन करा',
      updateTransaction: 'नोंद अपडेट करा',
      errorAmount: 'कृपया ० पेक्षा जास्त योग्य रक्कम टाका.',
      savedSuccess: 'नोंद जतन झाली.',
      updatedSuccess: 'नोंद अपडेट झाली.',
      deletedSuccess: 'नोंद हटवली गेली.',
      deleteConfirmTitle: 'हा व्यवहार हटवायचा का?',
      deleteConfirmMsg: 'ही नोंद कायमची हटवली जाईल आणि शिल्लक पुन्हा मोजली जाईल.',
    },
    history: {
      title: 'व्यवहार इतिहास',
      subtitle: 'सर्व उत्पन्न आणि खर्च शोधा, फिल्टर करा आणि संपादित करा.',
      searchPlaceholder: 'टीप, श्रेणी किंवा पेमेंट पद्धत शोधा...',
      allCategories: 'सर्व श्रेणी',
      fromDate: 'पासून तारीख',
      toDate: 'पर्यंत तारीख',
      minAmount: 'किमान रक्कम (₹)',
      maxAmount: 'कमाल रक्कम (₹)',
      sortBy: 'क्रम लावा',
      sortNewest: 'नवीन आधी',
      sortOldest: 'जुने आधी',
      sortHighest: 'जास्त रक्कम',
      sortLowest: 'कमी रक्कम',
      filteredIncome: 'उत्पन्न',
      filteredExpense: 'खर्च',
      filteredNet: 'निव्वळ',
      showingCount: 'नोंदी',
      emptyTitle: 'जुळणारे व्यवहार आढळले नाहीत',
      emptyDesc: 'तुमचा शोध किंवा फिल्टर बदलून पहा किंवा नवीन नोंद करा.',
      resetFilters: 'फिल्टर रीसेट करा',
      moreFilters: 'फिल्टर',
    },
    budgets: {
      title: 'बजेट आणि स्मरणपत्रे',
      subtitle: 'खर्चाची मर्यादा ठरवा आणि स्मार्ट सूचना मिळवा.',
      tabBudgets: 'बजेट',
      tabReminders: 'स्मरणपत्रे',
      overallTitle: 'एकूण खर्च मर्यादा',
      dailyBudget: 'दैनिक बजेट',
      weeklyBudget: 'साप्ताहिक बजेट',
      monthlyBudget: 'मासिक बजेट',
      categoryBudgetsTitle: 'श्रेणीनुसार मासिक मर्यादा',
      categoryBudgetsSub: 'जास्त खर्च टाळण्यासाठी प्रत्येक श्रेणीसाठी मर्यादा ठरवा.',
      editLimit: 'बदला',
      saveLimit: 'जतन करा',
      budgetSaved: 'बजेट मर्यादा जतन झाली.',
      setBudgetPrompt: 'मर्यादा ठरवण्यासाठी बदला वर क्लिक करा',
      spentOf: 'पैकी',
      overBy: 'अधिक खर्च',
      leftToSpend: 'उर्वरित',
      remindersTitle: 'स्मार्ट स्मरणपत्रे आणि सूचना',
      dailyReminder: 'दैनिक खर्च नोंदवण्याचे स्मरणपत्र',
      dailyReminderDesc: 'रोजचा खर्च नोंदवण्यासाठी ठराविक वेळी आठवण मिळवा.',
      reminderTime: 'स्मरणपत्र वेळ',
      reminderMessage: 'स्मरणपत्र संदेश',
      reminderDefaultMsg: 'आजचा खर्च MY MONEY MANAGER मध्ये नोंदवायला विसरू नका!',
      budgetAlerts: 'बजेट मर्यादा इशारा',
      budgetAlertsDesc: 'खर्च मर्यादेजवळ आल्यावर किंवा ओलांडल्यावर सूचना दाखवा.',
      alertThreshold: 'इशारा मर्यादा (%)',
      testReminder: 'चाचणी सूचना',
      browserPermGranted: 'ब्राउझर सूचना सुरू आहेत.',
      browserPermHint: 'सूचना मिळवण्यासाठी ब्राउझर परवानगी सुरू करा.',
      requestPermission: 'सूचना सुरू करा',
      activeAlerts: 'सक्रिय सूचना',
      noActiveAlerts: 'सर्व बजेट सुरक्षित मर्यादेत आहेत.',
      reminderSaved: 'स्मरणपत्र सेटिंग्ज जतन झाल्या.',
      todayReminderBannerTitle: 'आजच्या खर्चाचे स्मरणपत्र',
      todayReminderBannerDesc: 'तुम्ही आजचा एकही खर्च अद्याप नोंदवलेला नाही.',
      logNow: 'खर्च नोंदवा',
    },
    reports: {
      title: 'आर्थिक अहवाल',
      subtitle: 'तुमचे उत्पन्न, खर्च, बचत आणि महिन्यांची तुलना पहा.',
      weekly: 'साप्ताहिक',
      monthly: 'मासिक',
      yearly: 'वार्षिक',
      exportPdf: 'PDF डाउनलोड',
      exportExcel: 'Excel डाउनलोड',
      exportSuccessPdf: 'PDF अहवाल डाउनलोड झाला.',
      exportSuccessExcel: 'Excel अहवाल डाउनलोड झाला.',
      exportNoData: 'या कालावधीत डाउनलोड करण्यासाठी नोंदी नाहीत.',
      totalIncome: 'एकूण उत्पन्न',
      totalExpenses: 'एकूण खर्च',
      netSavings: 'एकूण बचत',
      savingsRate: 'बचत दर',
      highestCategory: 'सर्वाधिक खर्चाची श्रेणी',
      none: 'काही नाही',
      comparisonTitle: 'महिना-दर-महिना तुलना',
      vsPreviousMonth: 'मागील महिन्याच्या तुलनेत',
      previousMonth: 'मागील महिना',
      selectedMonth: 'निवडलेला महिना',
      trendTitle: 'उत्पन्न आणि खर्चाचा कल',
      breakdownTitle: 'श्रेणीनुसार विश्लेषण',
      txCount: 'नोंदी',
      share: 'हिस्सा',
      noDataPeriod: 'या कालावधीसाठी कोणतेही व्यवहार नोंदवलेले नाहीत.',
      changeLabel: 'बदल',
    },
    settings: {
      title: 'सेटिंग्ज',
      subtitle: 'भाषा, थीम, सुरक्षा आणि बॅकअप व्यवस्थापित करा.',
      accountSection: 'खाते',
      signedInAs: 'लॉगिन खाते',
      localGuest: 'स्थानिक डिव्हाइस प्रोफाइल',
      signOut: 'लॉग आउट',
      appearanceSection: 'भाषा आणि देखावा',
      language: 'अॅपची भाषा',
      theme: 'थीम मोड',
      lightMode: 'लाइट मोड (पांढरा)',
      darkMode: 'डार्क मोड (गडद)',
      securitySection: 'सुरक्षा',
      appLockPin: '४-अंकी पिन लॉक',
      appLockDesc: 'अॅप उघडताना पिन कोडची मागणी करा.',
      changePassword: 'पासवर्ड बदला',
      currentPassword: 'सध्याचा पासवर्ड',
      newPassword: 'नवीन पासवर्ड',
      passwordUpdated: 'पासवर्ड यशस्वीपणे बदलला.',
      dataSection: 'डेटा बॅकअप आणि रिस्टोअर',
      exportBackup: 'JSON बॅकअप डाउनलोड करा',
      exportBackupDesc: 'तुमचे सर्व व्यवहार, बजेट आणि सेटिंग्जची प्रत जतन करा.',
      importBackup: 'बॅकअप रिस्टोअर करा',
      importBackupDesc: 'पूर्वी जतन केलेली JSON बॅकअप फाइल निवडा.',
      backupExported: 'बॅकअप फाइल डाउनलोड झाली.',
      restorePreviewTitle: 'बॅकअप पूर्वदृश्य',
      restoreMerge: 'सध्याच्या माहितीत जोडा',
      restoreReplace: 'सर्व माहिती बदला',
      restoreSuccess: 'बॅकअप यशस्वीपणे रिस्टोअर झाला.',
      restoreError: 'अवैध बॅकअप फाइल. कृपया योग्य MY MONEY MANAGER बॅकअप निवडा.',
      recordsFound: 'व्यवहार बॅकअपमध्ये आढळले',
      clearAllData: 'सर्व आर्थिक माहिती हटवा',
      clearAllDesc: 'या खात्याचे सर्व व्यवहार हटवा आणि बजेट रीसेट करा.',
      clearConfirmTitle: 'सर्व नोंदी हटवायच्या का?',
      clearConfirmMsg: 'ही कृती पूर्ववत करता येणार नाही. आधी JSON बॅकअप घेणे योग्य राहील.',
      clearedSuccess: 'सर्व आर्थिक नोंदी हटवल्या.',
      installSection: 'अँड्रॉइड / होम स्क्रीन अॅप',
      installDesc: 'जलद आणि ऑफलाइन वापरासाठी अॅप इन्स्टॉल करा.',
      alreadyInstalled: 'अॅप या डिव्हाइसवर इन्स्टॉल केले आहे.',
      storageNote: 'तुमची माहिती या डिव्हाइसवर सुरक्षित जतन आहे. नियमित बॅकअप डाउनलोड करत रहा.',
    },
  },

  hi: {
    appName: 'MY MONEY MANAGER',
    tagline: 'माझा पैसा, माझा हिशोब!',
    nav: {
      dashboard: 'होम',
      history: 'इतिहास',
      add: 'जोड़ें',
      budgets: 'बजट',
      reports: 'रिपोर्ट',
      settings: 'सेटिंग्स',
    },
    common: {
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएं',
      edit: 'संपादित करें',
      close: 'बंद करें',
      confirm: 'पुष्टि करें',
      reset: 'रीसेट',
      clear: 'साफ करें',
      all: 'सभी',
      expense: 'खर्च',
      income: 'आय',
      savings: 'बचत',
      balance: 'शेष राशि',
      amount: 'राशि',
      category: 'श्रेणी',
      dateAndTime: 'तारीख और समय',
      paymentMethod: 'भुगतान का तरीका',
      notes: 'विवरण / नोट्स',
      today: 'आज',
      yesterday: 'कल',
      thisMonth: 'यह महीना',
      lastMonth: 'पिछला महीना',
      thisWeek: 'यह सप्ताह',
      allTime: 'सभी समय',
      search: 'खोजें',
      filter: 'फ़िल्टर',
      apply: 'लागू करें',
      loading: 'लोड हो रहा है...',
      noData: 'कोई डेटा उपलब्ध नहीं है',
      viewAll: 'सभी देखें',
      onTrack: 'नियंत्रण में',
      nearLimit: 'सीमा के करीब',
      exceeded: 'सीमा से अधिक',
      notSet: 'सेट नहीं',
      remaining: 'शेष',
      spent: 'खर्च हुआ',
      limit: 'सीमा',
      transactions: 'लेन-देन',
      loadSample: 'नमूना डेटा लोड करें',
      offlineBanner: 'ऑफ़लाइन मोड — आपका डेटा इस डिवाइस पर सुरक्षित सहेजा गया है।',
      installApp: 'ऐप इंस्टॉल करें',
    },
    categories: {
      food_drinks: 'खाना और पेय',
      petrol_transport: 'पेट्रोल और यातायात',
      shopping: 'खरीदारी',
      groceries: 'किराना',
      home_expenses: 'घर खर्च',
      electricity_bills: 'बिजली बिल',
      mobile_recharge: 'मोबाइल रिचार्ज',
      medical: 'चिकित्सा खर्च',
      entertainment: 'मनोरंजन',
      education: 'शिक्षा',
      other_expense: 'अन्य खर्च',
      monthly_salary: 'मासिक वेतन',
      business_income: 'व्यवसाय आय',
      extra_income: 'अतिरिक्त आय',
      other_income: 'अन्य आय',
    },
    paymentMethods: {
      upi: 'UPI / फ़ोनपे / जीपे',
      cash: 'नकद (Cash)',
      card: 'कार्ड (Card)',
      bank_transfer: 'बैंक ट्रांसफर',
      other: 'अन्य',
    },
    auth: {
      welcomeTitle: 'हर रुपये का आसान हिसाब',
      welcomeSubtitle: 'दैनिक आय, खर्च, बचत और बजट का सरल प्रबंधन।',
      signIn: 'साइन इन करें',
      createAccount: 'नया खाता बनाएं',
      continueGuest: 'इस डिवाइस पर सीधे शुरू करें',
      guestNote: 'बिना साइन-अप के तुरंत उपयोग शुरू करें।',
      name: 'पूरा नाम',
      namePlaceholder: 'उदा. राजेश कुलकर्णी',
      email: 'ईमेल पता',
      emailPlaceholder: 'name@example.com',
      password: 'पासवर्ड',
      passwordPlaceholder: 'कम से कम 6 अक्षर',
      confirmPassword: 'पासवर्ड की पुष्टि करें',
      switchAccount: 'खाता बदलें',
      localStorageNotice: 'आपके खाते और वित्तीय रिकॉर्ड सुरक्षित पासवर्ड हैशिंग के साथ इस ब्राउज़र में निजी रूप से सहेजे जाते हैं। अन्य डिवाइस पर ले जाने के लिए बैकअप डाउनलोड करें।',
      errorRequired: 'कृपया सभी आवश्यक फ़ील्ड भरें।',
      errorInvalidEmail: 'कृपया सही ईमेल पता दर्ज करें।',
      errorShortPassword: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      errorPasswordMismatch: 'पासवर्ड मेल नहीं खाते।',
      errorAccountExists: 'इस ईमेल से खाता पहले से मौजूद है।',
      errorInvalidCredentials: 'गलत ईमेल या पासवर्ड।',
      existingAccounts: 'इस डिवाइस पर सहेजे गए खाते',
    },
    pin: {
      enterPin: '4-अंकों का पिन दर्ज करें',
      setPin: 'नया 4-अंकों का पिन सेट करें',
      confirmPin: 'पिन की पुष्टि करें',
      wrongPin: 'गलत पिन। कृपया पुनः प्रयास करें।',
      pinMismatch: 'पिन मेल नहीं खाए। फिर से कोशिश करें।',
      pinEnabled: 'ऐप लॉक पिन चालू किया गया।',
      pinDisabled: 'ऐप लॉक पिन बंद किया गया।',
      lockNow: 'ऐप लॉक करें',
      unlockWithPassword: 'पासवर्ड उपयोग करें',
      useSignOut: 'साइन आउट करें',
      enterDigitsHint: 'सुरक्षा के लिए ऐप लॉक किया गया है।',
      changePin: 'पिन बदलें',
      disablePin: 'पिन बंद करें',
      setupPinTitle: 'अपने रिकॉर्ड सुरक्षित रखें',
    },
    dashboard: {
      greetingMorning: 'सुप्रभात',
      greetingAfternoon: 'नमस्कार',
      greetingEvening: 'शुभ संध्या',
      availableBalance: 'उपलब्ध शेष राशि',
      totalIncome: 'कुल आय',
      totalExpenses: 'कुल खर्च',
      todaysExpenses: 'आज का खर्च',
      monthlyExpenses: 'मासिक खर्च',
      totalSavings: 'कुल बचत',
      savingsRate: 'बचत दर',
      addExpense: 'खर्च जोड़ें',
      addIncome: 'आय जोड़ें',
      cashflowChartTitle: 'आय बनाम खर्च',
      cashflowChartSub: 'पिछले 6 महीनों का अवलोकन',
      categoryBreakdownTitle: 'श्रेणी के अनुसार खर्च',
      categoryBreakdownSub: 'वर्तमान माह का विवरण',
      dailyTrendTitle: 'दैनिक खर्च का रुझान',
      dailyTrendSub: 'पिछले 14 दिन',
      recentTransactions: 'हाल के लेन-देन',
      emptyTitle: 'अपना हिसाब शुरू करें',
      emptyDesc: 'बैलेंस, चार्ट और मासिक रिपोर्ट देखने के लिए अपनी पहली आय या खर्च जोड़ें।',
      alertsHeading: 'बजट और रिमाइंडर अलर्ट',
      monthlyBudgetStatus: 'मासिक बजट',
      ofBudgetUsed: 'उपयोग किया गया',
      noExpensesYet: 'इस महीने अभी तक कोई खर्च दर्ज नहीं हुआ है।',
    },
    txModal: {
      addExpenseTitle: 'खर्च जोड़ें',
      addIncomeTitle: 'आय जोड़ें',
      editExpenseTitle: 'खर्च संपादित करें',
      editIncomeTitle: 'आय संपादित करें',
      quickAmounts: 'त्वरित राशि',
      notesPlaceholder: 'उदा. चाय-नाश्ता, पेट्रोल, घर किराया...',
      selectCategory: 'श्रेणी चुनें',
      saveTransaction: 'एंट्री सहेजें',
      updateTransaction: 'एंट्री अपडेट करें',
      errorAmount: 'कृपया 0 से अधिक सही राशि दर्ज करें।',
      savedSuccess: 'लेन-देन सहेजा गया।',
      updatedSuccess: 'लेन-देन अपडेट किया गया।',
      deletedSuccess: 'लेन-देन हटाया गया।',
      deleteConfirmTitle: 'लेन-देन हटाएं?',
      deleteConfirmMsg: 'यह प्रविष्टि स्थायी रूप से हट जाएगी और शेष राशि पुनः गिनी जाएगी।',
    },
    history: {
      title: 'लेन-देन इतिहास',
      subtitle: 'सभी आय और खर्च खोजें, फ़िल्टर करें और संपादित करें।',
      searchPlaceholder: 'नोट्स, श्रेणी, भुगतान विधि खोजें...',
      allCategories: 'सभी श्रेणियाँ',
      fromDate: 'प्रारंभ तिथि',
      toDate: 'अंतिम तिथि',
      minAmount: 'न्यूनतम राशि (₹)',
      maxAmount: 'अधिकतम राशि (₹)',
      sortBy: 'क्रमबद्ध करें',
      sortNewest: 'नवीनतम पहले',
      sortOldest: 'पुराने पहले',
      sortHighest: 'उच्चतम राशि',
      sortLowest: 'न्यूनतम राशि',
      filteredIncome: 'आय',
      filteredExpense: 'खर्च',
      filteredNet: 'शुद्ध',
      showingCount: 'प्रविष्टियाँ',
      emptyTitle: 'कोई मिलान वाला लेन-देन नहीं मिला',
      emptyDesc: 'अपनी खोज या फ़िल्टर बदलकर देखें, या नई प्रविष्टि जोड़ें।',
      resetFilters: 'फ़िल्टर रीसेट करें',
      moreFilters: 'फ़िल्टर',
    },
    budgets: {
      title: 'बजट और रिमाइंडर',
      subtitle: 'अपनी खर्च सीमा निर्धारित करें और स्मार्ट अलर्ट पाएं।',
      tabBudgets: 'बजट',
      tabReminders: 'रिमाइंडर',
      overallTitle: 'कुल खर्च सीमा',
      dailyBudget: 'दैनिक बजट',
      weeklyBudget: 'साप्ताहिक बजट',
      monthlyBudget: 'मासिक बजट',
      categoryBudgetsTitle: 'श्रेणी के अनुसार मासिक सीमा',
      categoryBudgetsSub: 'अधिक खर्च रोकने के लिए प्रत्येक श्रेणी की सीमा सेट करें।',
      editLimit: 'संपादित करें',
      saveLimit: 'सहेजें',
      budgetSaved: 'बजट सीमा अपडेट की गई।',
      setBudgetPrompt: 'सीमा सेट करने के लिए संपादित करें पर क्लिक करें',
      spentOf: 'में से',
      overBy: 'अधिक खर्च',
      leftToSpend: 'शेष',
      remindersTitle: 'स्मार्ट रिमाइंडर और अलर्ट',
      dailyReminder: 'दैनिक खर्च प्रविष्टि रिमाइंडर',
      dailyReminderDesc: 'रोज़ का खर्च दर्ज करने के लिए निर्धारित समय पर याद दिलाएं।',
      reminderTime: 'रिमाइंडर समय',
      reminderMessage: 'रिमाइंडर संदेश',
      reminderDefaultMsg: 'आज का खर्च MY MONEY MANAGER में दर्ज करना न भूलें!',
      budgetAlerts: 'बजट अलर्ट',
      budgetAlertsDesc: 'जब खर्च किसी सीमा के करीब या ऊपर जाए तो चेतावनी दिखाएं।',
      alertThreshold: 'चेतावनी सीमा (%)',
      testReminder: 'रिमाइंडर जांचें',
      browserPermGranted: 'ब्राउज़र सूचनाएं चालू हैं।',
      browserPermHint: 'सूचनाएं पाने के लिए ब्राउज़र अनुमति चालू करें।',
      requestPermission: 'सूचनाएं चालू करें',
      activeAlerts: 'सक्रिय अलर्ट',
      noActiveAlerts: 'सभी बजट सुरक्षित सीमा के भीतर हैं।',
      reminderSaved: 'रिमाइंडर सेटिंग्स सहेजी गईं।',
      todayReminderBannerTitle: 'दैनिक खर्च रिमाइंडर',
      todayReminderBannerDesc: 'आपने आज अभी तक कोई खर्च दर्ज नहीं किया है।',
      logNow: 'खर्च दर्ज करें',
    },
    reports: {
      title: 'वित्तीय रिपोर्ट',
      subtitle: 'अपनी आय, खर्च, बचत और मासिक तुलना का विश्लेषण करें।',
      weekly: 'साप्ताहिक',
      monthly: 'मासिक',
      yearly: 'वार्षिक',
      exportPdf: 'PDF निर्यात',
      exportExcel: 'Excel निर्यात',
      exportSuccessPdf: 'PDF रिपोर्ट डाउनलोड हो गई।',
      exportSuccessExcel: 'Excel रिपोर्ट डाउनलोड हो गई।',
      exportNoData: 'निर्यात करने के लिए इस अवधि में कोई लेन-देन नहीं है।',
      totalIncome: 'कुल आय',
      totalExpenses: 'कुल खर्च',
      netSavings: 'शुद्ध बचत',
      savingsRate: 'बचत दर',
      highestCategory: 'सबसे अधिक खर्च वाली श्रेणी',
      none: 'कोई नहीं',
      comparisonTitle: 'महीने-दर-महीने तुलना',
      vsPreviousMonth: 'पिछले महीने की तुलना में',
      previousMonth: 'पिछला महीना',
      selectedMonth: 'चयनित महीना',
      trendTitle: 'आय और खर्च का रुझान',
      breakdownTitle: 'श्रेणी विवरण',
      txCount: 'प्रविष्टियाँ',
      share: 'हिस्सा',
      noDataPeriod: 'इस अवधि के लिए कोई लेन-देन दर्ज नहीं है।',
      changeLabel: 'परिवर्तन',
    },
    settings: {
      title: 'सेटिंग्स',
      subtitle: 'भाषा, थीम, सुरक्षा और बैकअप प्रबंधित करें।',
      accountSection: 'खाता',
      signedInAs: 'लॉग इन खाता',
      localGuest: 'स्थानीय डिवाइस प्रोफ़ाइल',
      signOut: 'साइन आउट',
      appearanceSection: 'भाषा और थीम',
      language: 'ऐप की भाषा',
      theme: 'थीम मोड',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      securitySection: 'सुरक्षा',
      appLockPin: '4-अंकों का पिन लॉक',
      appLockDesc: 'ऐप खोलने पर पिन कोड मांगें।',
      changePassword: 'पासवर्ड बदलें',
      currentPassword: 'वर्तमान पासवर्ड',
      newPassword: 'नया पासवर्ड',
      passwordUpdated: 'पासवर्ड सफलतापूर्वक अपडेट किया गया।',
      dataSection: 'बैकअप और रीस्टोर',
      exportBackup: 'JSON बैकअप डाउनलोड करें',
      exportBackupDesc: 'अपने सभी लेन-देन, बजट और सेटिंग्स की प्रति सहेजें।',
      importBackup: 'बैकअप से रीस्टोर करें',
      importBackupDesc: 'पहले सहेजी गई JSON बैकअप फ़ाइल चुनें।',
      backupExported: 'बैकअप फ़ाइल डाउनलोड हो गई।',
      restorePreviewTitle: 'बैकअप पूर्वावलोकन',
      restoreMerge: 'मौजूदा डेटा के साथ जोड़ें',
      restoreReplace: 'सभी मौजूदा डेटा बदलें',
      restoreSuccess: 'बैकअप सफलतापूर्वक रीस्टोर किया गया।',
      restoreError: 'अमान्य बैकअप फ़ाइल। कृपया सही MY MONEY MANAGER बैकअप चुनें।',
      recordsFound: 'लेन-देन बैकअप में मिले',
      clearAllData: 'सभी वित्तीय डेटा हटाएं',
      clearAllDesc: 'इस खाते के सभी लेन-देन हटाएं और बजट रीसेट करें।',
      clearConfirmTitle: 'सभी रिकॉर्ड हटाएं?',
      clearConfirmMsg: 'यह क्रिया पूर्ववत नहीं की जा सकती। पहले JSON बैकअप डाउनलोड करें।',
      clearedSuccess: 'सभी वित्तीय रिकॉर्ड हटा दिए गए।',
      installSection: 'एंड्रॉइड / होम स्क्रीन ऐप',
      installDesc: 'त्वरित और ऑफ़लाइन उपयोग के लिए ऐप इंस्टॉल करें।',
      alreadyInstalled: 'यह ऐप इस डिवाइस पर इंस्टॉल है।',
      storageNote: 'आपका डेटा इस डिवाइस पर सुरक्षित सहेजा जाता है। नियमित रूप से बैकअप डाउनलोड करें।',
    },
  },
};
