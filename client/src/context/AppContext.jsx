// AI Financial Twin - AppContext
import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

const API_URL = 'http://localhost:5000/api';

// Initial Mock Data Fallbacks
const DEFAULT_TRANSACTIONS = [
  { id: 't1', desc: 'SaaS Monthly Salary', amount: 95000, type: 'income', category: 'Salary', date: '2026-06-01', tag: 'primary', mood: 'Excited', paymentMethod: 'Bank Transfer' },
  { id: 't2', desc: 'Whole Foods Grocery Run', amount: 4800, type: 'expense', category: 'Food', date: '2026-06-02', tag: 'essential', mood: 'Happy', paymentMethod: 'Credit Card' },
  { id: 't3', desc: 'Electricity & Internet', amount: 3500, type: 'expense', category: 'Bills', date: '2026-06-04', tag: 'bills', mood: 'Tired', paymentMethod: 'Auto-Pay' },
  { id: 't4', desc: 'Trendy Winter Jacket', amount: 8500, type: 'expense', category: 'Shopping', date: '2026-06-05', tag: 'luxury', mood: 'Stressed', paymentMethod: 'Debit Card' },
  { id: 't5', desc: 'Weekend Movie & Dinner', amount: 4200, type: 'expense', category: 'Entertainment', date: '2026-06-06', tag: 'social', mood: 'Excited', paymentMethod: 'UPI' },
  { id: 't6', desc: 'Gas Station Refuel', amount: 3200, type: 'expense', category: 'Travel', date: '2026-06-08', tag: 'commute', mood: 'Tired', paymentMethod: 'Cash' },
  { id: 't7', desc: 'Freelance UI Design', amount: 25000, type: 'income', category: 'Freelance', date: '2026-06-09', tag: 'bonus', mood: 'Happy', paymentMethod: 'Paypal' },
  { id: 't8', desc: 'Monthly Gym Membership', amount: 2500, type: 'expense', category: 'Healthcare', date: '2026-06-10', tag: 'health', mood: 'Excited', paymentMethod: 'Credit Card' }
];

const DEFAULT_BUDGETS = {
  Food: 15000,
  Travel: 8000,
  Shopping: 12000,
  Bills: 10000,
  Entertainment: 10000,
  Investment: 20000,
  Emergency: 10000,
  Healthcare: 5000,
  Education: 10000
};

const DEFAULT_GOALS = [
  { id: 'g1', title: 'MacBook Pro M4', target: 180000, current: 85000, category: 'Laptop', date: '2026-10-31', icon: 'laptop' },
  { id: 'g2', title: 'Mountain E-Bike', target: 120000, current: 30000, category: 'Bike', date: '2026-12-15', icon: 'bike' },
  { id: 'g3', title: 'Bali Beach Escapade', target: 200000, current: 50000, category: 'Trip', date: '2027-04-30', icon: 'plane' },
  { id: 'g4', title: 'Emergency Fund Pillar', target: 300000, current: 200000, category: 'Emergency Fund', date: '2026-09-01', icon: 'shield' }
];

const DEFAULT_SUBSCRIPTIONS = [
  { id: 's1', name: 'Netflix Premium', cost: 649, frequency: 'monthly', nextPayment: '2026-06-20', category: 'Entertainment', logo: 'netflix' },
  { id: 's2', name: 'Spotify Duo', cost: 179, frequency: 'monthly', nextPayment: '2026-06-25', category: 'Entertainment', logo: 'spotify' },
  { id: 's3', name: 'AWS Cloud Backup', cost: 1200, frequency: 'monthly', nextPayment: '2026-06-28', category: 'Cloud Storage', logo: 'cloud' },
  { id: 's4', name: 'Adobe Creative Cloud', cost: 4200, frequency: 'monthly', nextPayment: '2026-07-01', category: 'Education', logo: 'adobe' }
];

const DEFAULT_CHALLENGES = [
  { id: 'c1', title: 'No Coffee Week', desc: 'Avoid ordering gourmet coffees for 7 days.', reward: 150, xp: 50, category: 'Food', status: 'active', currentStreak: 4, targetStreak: 7, badge: '☕ Coffee Master' },
  { id: 'c2', title: 'Ride the Green Wave', desc: 'Use public transport for 5 consecutive work commutes.', reward: 250, xp: 80, category: 'Travel', status: 'completed', currentStreak: 5, targetStreak: 5, badge: '🌱 Eco Rider' },
  { id: 'c3', title: 'No-Spend Weekend', desc: 'Zero discretionary outgoings on Saturday & Sunday.', reward: 500, xp: 150, category: 'Shopping', status: 'active', currentStreak: 1, targetStreak: 2, badge: '🛡️ Wealth Shield' }
];

const DEFAULT_NOTIFICATIONS = [
  { id: 'n1', title: 'Budget Limit Warning', desc: 'You have consumed 85% of your Shopping budget.', type: 'warning', date: '2026-06-11' },
  { id: 'n2', title: 'Upcoming Subscription', desc: 'Netflix Premium (₹649) is due in 9 days.', type: 'info', date: '2026-06-11' }
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('aether_theme') || 'dark');
  const [currency, setCurrency] = useState(localStorage.getItem('aether_currency') || '₹');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('aether_user')) || null);
  const [token, setToken] = useState(localStorage.getItem('aether_token') || null);
  const [localMode, setLocalMode] = useState(true);

  // Core Financial State Arrays
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [goals, setGoals] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Theme Sync helper
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('aether_theme', theme);
  }, [theme]);

  // Load and synchronize initial state parameters
  useEffect(() => {
    loadLocalState();
    if (token) {
      syncWithBackend();
    }
  }, [token]);

  const loadLocalState = () => {
    const localTx = localStorage.getItem('aether_transactions');
    const localBgt = localStorage.getItem('aether_budgets');
    const localGl = localStorage.getItem('aether_goals');
    const localSub = localStorage.getItem('aether_subscriptions');
    const localClg = localStorage.getItem('aether_challenges');
    const localNotif = localStorage.getItem('aether_notifications');

    setTransactions(localTx ? JSON.parse(localTx) : DEFAULT_TRANSACTIONS);
    setBudgets(localBgt ? JSON.parse(localBgt) : DEFAULT_BUDGETS);
    setGoals(localGl ? JSON.parse(localGl) : DEFAULT_GOALS);
    setSubscriptions(localSub ? JSON.parse(localSub) : DEFAULT_SUBSCRIPTIONS);
    setChallenges(localClg ? JSON.parse(localClg) : DEFAULT_CHALLENGES);
    setNotifications(localNotif ? JSON.parse(localNotif) : DEFAULT_NOTIFICATIONS);
  };

  const syncWithBackend = async () => {
    try {
      setLocalMode(false);
      // Try hitting the live Express server endpoints if active
      const headers = { Authorization: `Bearer ${token}` };
      
      const txRes = await fetch(`${API_URL}/transactions`, { headers });
      if (txRes.ok) {
        const txData = await txRes.json();
        setTransactions(txData);
        localStorage.setItem('aether_transactions', JSON.stringify(txData));
      }
      
      const bgtRes = await fetch(`${API_URL}/budgets`, { headers });
      if (bgtRes.ok) {
        const bgtData = await bgtRes.json();
        setBudgets(bgtData);
        localStorage.setItem('aether_budgets', JSON.stringify(bgtData));
      }

      const glRes = await fetch(`${API_URL}/goals`, { headers });
      if (glRes.ok) {
        const glData = await glRes.json();
        setGoals(glData);
        localStorage.setItem('aether_goals', JSON.stringify(glData));
      }
    } catch (err) {
      console.warn('Backend server connection failed. Running in Local Storage Mode.');
      setLocalMode(true);
      loadLocalState();
    }
  };

  // State Save triggers
  const saveStateToStorage = (type, updatedVal) => {
    localStorage.setItem(`aether_${type}`, JSON.stringify(updatedVal));
  };

  // --- REGISTRATION & SESSION MANAGEMENT ---
  const handleRegister = async (name, email, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('aether_user', JSON.stringify(data.user));
      localStorage.setItem('aether_token', data.token);
      setLocalMode(false);
      return { success: true };
    } catch (err) {
      // Offline fallback registration
      const mockUser = { id: 'u_mock', name, email };
      setUser(mockUser);
      setToken('mock_token_secret');
      localStorage.setItem('aether_user', JSON.stringify(mockUser));
      localStorage.setItem('aether_token', 'mock_token_secret');
      setLocalMode(true);
      showToastNotification('Running in local offline mode', 'info');
      return { success: true };
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('aether_user', JSON.stringify(data.user));
      localStorage.setItem('aether_token', data.token);
      setLocalMode(false);
      return { success: true };
    } catch (err) {
      // Offline fallback login check
      if (email === 'demo@aether.ai' || email.includes('@')) {
        const mockUser = { id: 'u1', name: 'Demo User', email };
        setUser(mockUser);
        setToken('mock_token_secret');
        localStorage.setItem('aether_user', JSON.stringify(mockUser));
        localStorage.setItem('aether_token', 'mock_token_secret');
        setLocalMode(true);
        loadLocalState();
        showToastNotification('Connected via Local Demo Account', 'success');
        return { success: true };
      }
      return { success: false, message: 'Invalid credentials. Use demo@aether.ai / password123' };
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('aether_user');
    localStorage.removeItem('aether_token');
    showToastNotification('Logged out successfully', 'info');
  };

  // --- CRUD TRANSACTIONS ---
  const addTransaction = async (tx) => {
    const newTx = { ...tx, id: Date.now().toString(36) };
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    saveStateToStorage('transactions', updated);

    // Dynamic budget capacity warnings on add
    if (tx.type === 'expense') {
      checkBudgetWarnings(tx.category, tx.amount);
    }

    if (!localMode && token) {
      try {
        await fetch(`${API_URL}/transactions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(tx)
        });
      } catch (err) {
        console.warn('API Sync postponed: added locally.');
      }
    }
  };

  const deleteTransaction = async (id) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    saveStateToStorage('transactions', updated);
    
    if (!localMode && token) {
      try {
        await fetch(`${API_URL}/transactions/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (err) {
        console.warn('API Sync postponed: deleted locally.');
      }
    }
  };

  const updateTransaction = async (id, updatedTx) => {
    const updatedList = transactions.map(t => t.id === id ? { ...t, ...updatedTx } : t);
    setTransactions(updatedList);
    saveStateToStorage('transactions', updatedList);

    if (!localMode && token) {
      try {
        await fetch(`${API_URL}/transactions/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(updatedTx)
        });
      } catch (err) {
        console.warn('API Sync postponed: updated locally.');
      }
    }
  };

  // --- CRUD BUDGETS ---
  const updateBudgets = async (updatedBudgets) => {
    const merged = { ...budgets, ...updatedBudgets };
    setBudgets(merged);
    saveStateToStorage('budgets', merged);

    if (!localMode && token) {
      try {
        await fetch(`${API_URL}/budgets`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(updatedBudgets)
        });
      } catch (err) {
        console.warn('API Sync postponed: budgets updated locally.');
      }
    }
  };

  // --- CRUD GOALS ---
  const addGoal = async (gl) => {
    const newGl = { ...gl, id: Date.now().toString(36), current: parseFloat(gl.current || 0) };
    const updated = [...goals, newGl];
    setGoals(updated);
    saveStateToStorage('goals', updated);

    if (!localMode && token) {
      try {
        await fetch(`${API_URL}/goals`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(gl)
        });
      } catch (err) {
        console.warn('API Sync postponed.');
      }
    }
  };

  const deleteGoal = async (id) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    saveStateToStorage('goals', updated);
  };

  const updateGoalProgress = (id, newAmt) => {
    const updated = goals.map(g => {
      if (g.id === id) {
        const nextAmt = Math.min(g.target, parseFloat(newAmt));
        if (nextAmt >= g.target) {
          triggerGoalNotification(g.title);
        }
        return { ...g, current: nextAmt };
      }
      return g;
    });
    setGoals(updated);
    saveStateToStorage('goals', updated);
  };

  // --- RECURRING SUBSCRIPTIONS ---
  const addSubscription = (sub) => {
    const newSub = { ...sub, id: Date.now().toString(36) };
    const updated = [...subscriptions, newSub];
    setSubscriptions(updated);
    saveStateToStorage('subscriptions', updated);
  };

  const cancelSubscription = (id) => {
    const updated = subscriptions.filter(s => s.id !== id);
    setSubscriptions(updated);
    saveStateToStorage('subscriptions', updated);
    showToastNotification('Subscription logged for cancellation', 'info');
  };

  // --- SPLIT BILLS SYSTEM ---
  const addSettlement = (amount, desc) => {
    // Add split transaction helper
    const newTx = {
      id: Date.now().toString(36),
      desc: `Bill split: ${desc}`,
      amount: parseFloat(amount),
      type: 'income',
      category: 'Other',
      date: new Date().toISOString().split('T')[0],
      tag: 'split-settled',
      mood: 'Happy'
    };
    setTransactions([newTx, ...transactions]);
    showToastNotification('Split settlement recorded', 'success');
  };

  // --- TOAST NOTIFICATIONS ---
  const showToastNotification = (title, type = 'info') => {
    const newNotif = {
      id: Date.now().toString(36),
      title,
      desc: new Date().toLocaleTimeString(),
      type,
      date: new Date().toISOString().split('T')[0]
    };
    const list = [newNotif, ...notifications];
    setNotifications(list);
    saveStateToStorage('notifications', list);
  };

  const checkBudgetWarnings = (category, amount) => {
    const limit = budgets[category] || 0;
    if (limit <= 0) return;

    // Calculate current month's expenses for this category
    const spent = transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + t.amount, 0) + parseFloat(amount);

    if (spent > limit) {
      showToastNotification(`ALERT: ${category} budget exceeded by ${currency}${(spent - limit).toLocaleString()}`, 'danger');
    } else if (spent >= limit * 0.8) {
      showToastNotification(`WARNING: ${category} budget is at ${Math.round((spent/limit)*100)}% capacity.`, 'warning');
    }
  };

  const triggerGoalNotification = (goalTitle) => {
    showToastNotification(`MILESTONE: You achieved your goal '${goalTitle}'! 🎉`, 'success');
  };

  // --- FLAGSHIP AI TWIN SIMULATION ENGINE ---
  const runTwinSimulation = (scenario) => {
    // Computes line graphs based on simulation queries
    const currentBalance = transactions
      .reduce((sum, t) => t.type === 'income' ? sum + t.amount : sum - t.amount, 0);

    const monthlyIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyNet = monthlyIncome - monthlyExpense;
    
    let simulatedNet = monthlyNet;
    let adjustment = 0;
    let title = 'Standard Projections';
    let alertMessage = '';

    switch(scenario) {
      case 'laptop':
        adjustment = -90000;
        title = 'After purchasing a laptop (₹90,000)';
        alertMessage = 'Balance drops sharply immediately. Short-term emergency reserves are affected, recovery takes 3.4 months.';
        break;
      case 'salary_up':
        simulatedNet += (monthlyIncome * 0.2);
        title = 'Salary increases by 20%';
        alertMessage = 'Savings accelerate! Your estimated completion dates for all active targets advance by an average of 42 days.';
        break;
      case 'lose_job':
        simulatedNet = -monthlyExpense; // Zero income
        title = 'Losing your job for 2 months';
        alertMessage = 'Emergency buffer is deployed. Your safety buffer will decrease from 80% to 15%. Recommend reduction in dining out.';
        break;
      case 'save_5k':
        simulatedNet += 5000;
        title = 'Saving an extra ₹5,000 monthly';
        alertMessage = 'Compounded return at 7% yields an additional ₹62,400 over the next 12 months.';
        break;
      case 'invest_10k':
        simulatedNet += 10000;
        title = 'Investing ₹10,000 monthly';
        alertMessage = 'Equity projections estimate your net portfolio value reaching ₹1.35 Lakhs by next year.';
        break;
      default:
        break;
    }

    const labels = ['Now', '1 Month', '2 Months', '3 Months', '6 Months', '12 Months'];
    const projection = [
      currentBalance,
      currentBalance + adjustment + simulatedNet,
      currentBalance + adjustment + (simulatedNet * 2),
      currentBalance + adjustment + (simulatedNet * 3),
      currentBalance + adjustment + (simulatedNet * 6),
      currentBalance + adjustment + (simulatedNet * 12)
    ];

    return {
      title,
      alertMessage,
      chartData: labels.map((label, idx) => ({ name: label, Balance: Math.round(projection[idx]) }))
    };
  };

  // --- FLOATING AI CHATBOT INTERACTIVE NLP ---
  const handleChatbotQuery = (query) => {
    const q = query.toLowerCase();
    
    // Sums
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    // Category breakdown
    const categoryBreakdown = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + t.amount;
    });

    let topCategory = 'None';
    let topVal = 0;
    Object.keys(categoryBreakdown).forEach(c => {
      if (categoryBreakdown[c] > topVal) {
        topVal = categoryBreakdown[c];
        topCategory = c;
      }
    });

    if (q.includes('spend') || q.includes('most') || q.includes('highest')) {
      return `Your highest spending category is <strong>${topCategory}</strong> at ${currency}${topVal.toLocaleString()}. Total outgoings this month are ${currency}${totalExpenses.toLocaleString()}.`;
    }
    
    if (q.includes('save') || q.includes('saving') || q.includes('left')) {
      const rate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;
      return `You have saved ${currency}${balance.toLocaleString()} this period. That represents a savings rate of **${rate}%**. Excellent effort!`;
    }

    if (q.includes('food') || q.includes('grocery') || q.includes('eat')) {
      const foodSpent = categoryBreakdown['Food'] || 0;
      return `You spent ${currency}${foodSpent.toLocaleString()} on food and dining this month, representing ${Math.round((foodSpent / (totalExpenses || 1)) * 100)}% of your expenses.`;
    }

    if (q.includes('predict') || q.includes('future') || q.includes('next month')) {
      const nextBal = balance + (totalIncome - totalExpenses);
      return `Based on active trends, your balance next month is projected to increase to ${currency}${nextBal.toLocaleString()}, assuming spending limits are maintained.`;
    }

    return "Hello! I am your Aether Financial Twin AI. I analyze your real-time transactions to optimize savings. Try asking me: 'Where did I spend the most?', 'How much did I save?', or 'Predict next month's balance'.";
  };

  // --- FINANCIAL HEALTH SPEEDOMETER SCORE ---
  const getFinancialHealthScore = () => {
    // Calculates score out of 100 based on core metrics
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    if (totalIncome === 0) return { score: 50, rating: 'Average', desc: 'Add income to initialize score.' };

    const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100;
    
    // Adhesion check
    let budgetOverruns = 0;
    const expenseByCategory = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
    });

    Object.keys(budgets).forEach(cat => {
      const spent = expenseByCategory[cat] || 0;
      if (spent > budgets[cat]) {
        budgetOverruns++;
      }
    });

    // Score deduction math
    let score = 75; // Baseline
    
    if (savingsRate >= 30) score += 15;
    else if (savingsRate >= 15) score += 5;
    else if (savingsRate < 0) score -= 25;
    else score -= 10;

    score -= (budgetOverruns * 8);

    // Bound limits
    score = Math.max(10, Math.min(100, score));

    let rating = 'Average';
    let desc = 'You are maintaining a stable cash flow. Trimming minor luxuries could boost investments.';

    if (score >= 85) {
      rating = 'Excellent';
      desc = 'Outstanding financial discipline! You adhere to budgets, hold healthy savings, and build equity.';
    } else if (score >= 65) {
      rating = 'Good';
      desc = 'Healthy position. Minimize credit use and prioritize building your Emergency Fund.';
    } else if (score < 40) {
      rating = 'Poor';
      desc = 'Critical attention required. Monthly outgoings exceed your limits. Deploy budget freezes immediately.';
    }

    return { score, rating, desc };
  };

  // Global resets
  const resetAllData = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
    loadLocalState();
    showToastNotification('All local data records have been wiped clean', 'info');
  };

  return (
    <AppContext.Provider value={{
      theme, setTheme,
      currency, setCurrency,
      user, setUser,
      token, setToken,
      localMode,
      transactions,
      budgets,
      goals,
      subscriptions,
      challenges,
      notifications,
      handleRegister,
      handleLogin,
      handleLogout,
      addTransaction,
      deleteTransaction,
      updateTransaction,
      updateBudgets,
      addGoal,
      deleteGoal,
      updateGoalProgress,
      addSubscription,
      cancelSubscription,
      addSettlement,
      showToastNotification,
      runTwinSimulation,
      handleChatbotQuery,
      getFinancialHealthScore,
      resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
