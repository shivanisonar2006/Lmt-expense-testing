// AI Financial Twin - Dashboard.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { 
  TrendingUp, Wallet, ArrowDownRight, ArrowUpRight, 
  Coins, PiggyBank, ShieldAlert, Sparkles, Plus, Calendar, 
  Smile, Landmark, AlertTriangle, Lightbulb 
} from 'lucide-react';

const CATEGORY_COLORS = {
  Salary: '#10b981', Food: '#f59e0b', Bills: '#3b82f6',
  Shopping: '#ec4899', Entertainment: '#8b5cf6', Travel: '#06b6d4',
  Healthcare: '#ef4444', Education: '#a855f7', Other: '#6b7280'
};

const Dashboard = () => {
  const { 
    transactions, budgets, currency, addTransaction, 
    getFinancialHealthScore 
  } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState('expense'); // expense vs income
  
  // Form fields
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [mood, setMood] = useState('Happy');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [tag, setTag] = useState('');

  // Daily Spending Limit preference state
  const [dailyLimit, setDailyLimit] = useState(2000);

  // --- STATS CALCULATIONS ---
  const incomeTotal = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseTotal = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const currentBalance = incomeTotal - expenseTotal;
  
  const savings = Math.max(0, currentBalance * 0.4);
  const investments = Math.max(0, currentBalance * 0.35);
  const emergencyFund = Math.max(0, currentBalance * 0.25);

  const savingsRate = incomeTotal > 0 ? Math.round(((incomeTotal - expenseTotal) / incomeTotal) * 100) : 0;

  // Financial Health
  const { score, rating, desc } = getFinancialHealthScore();

  // --- CHART 1: Category Doughnut ---
  const categorySpent = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    categorySpent[t.category] = (categorySpent[t.category] || 0) + t.amount;
  });

  const pieData = Object.keys(categorySpent).map(cat => ({
    name: cat,
    value: categorySpent[cat],
    color: CATEGORY_COLORS[cat] || CATEGORY_COLORS.Other
  }));

  // --- CHART 2: Trend Area Chart ---
  const dailyHistory = {};
  // Create last 7 days slots
  for(let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    dailyHistory[key] = { name: d.toLocaleDateString('en-US', { weekday: 'short' }), Income: 0, Expense: 0 };
  }

  transactions.forEach(t => {
    if (dailyHistory[t.date]) {
      if (t.type === 'income') {
        dailyHistory[t.date].Income += t.amount;
      } else {
        dailyHistory[t.date].Expense += t.amount;
      }
    }
  });

  const areaData = Object.keys(dailyHistory).map(k => dailyHistory[k]);

  // Form submission handler
  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount || parseFloat(amount) <= 0) return;

    addTransaction({
      desc: title,
      amount: parseFloat(amount),
      type: modalType,
      category,
      date,
      mood,
      paymentMethod,
      tag
    });

    // Reset Form
    setTitle('');
    setAmount('');
    setTag('');
    setShowAddModal(false);
  };

  const handleOpenModal = (type) => {
    setModalType(type);
    setCategory(type === 'income' ? 'Salary' : 'Food');
    setShowAddModal(true);
  };

  // Speedometer needle angle calculation (Range: -90deg to +90deg)
  const needleRotation = -90 + (score / 100) * 180;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner Overview cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Balance Card */}
        <div className="glass-panel p-6 border-l-4 border-violet-500 relative overflow-hidden bg-gradient-to-tr from-violet-600/5 to-cyan-500/5">
          <div className="flex justify-between items-center text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">Net balance</span>
            <Wallet className="w-4 h-4 text-violet-500" />
          </div>
          <h3 className="font-display font-extrabold text-3xl text-slate-900 dark:text-white mb-2">
            {currency}{currentBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          <p className="text-[10px] text-emerald-500 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            +4.2% from last week
          </p>
        </div>

        {/* Income Card */}
        <div className="glass-panel p-6 border-l-4 border-emerald-500">
          <div className="flex justify-between items-center text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">Monthly Income</span>
            <ArrowDownRight className="w-4 h-4 text-emerald-500" />
          </div>
          <h3 className="font-display font-extrabold text-3xl text-emerald-500 mb-2">
            {currency}{incomeTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </h3>
          <p className="text-[10px] text-slate-400">Total inflows logged</p>
        </div>

        {/* Expenses Card */}
        <div className="glass-panel p-6 border-l-4 border-rose-500">
          <div className="flex justify-between items-center text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">Monthly Expenses</span>
            <ArrowUpRight className="w-4 h-4 text-rose-500" />
          </div>
          <h3 className="font-display font-extrabold text-3xl text-rose-500 mb-2">
            {currency}{expenseTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </h3>
          <p className="text-[10px] text-slate-400">Total outflows logged</p>
        </div>

        {/* Savings Card */}
        <div className="glass-panel p-6 border-l-4 border-cyan-500">
          <div className="flex justify-between items-center text-slate-400 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider">Savings Rate</span>
            <PiggyBank className="w-4 h-4 text-cyan-500" />
          </div>
          <h3 className="font-display font-extrabold text-3xl text-cyan-500 mb-2">
            {savingsRate}%
          </h3>
          <p className="text-[10px] text-slate-400">{currency}{Math.max(0, currentBalance).toLocaleString()} active capital</p>
        </div>

      </div>

      {/* Main Grid: Health Score & Trend Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Speedometer Health Gauge */}
        <div className="glass-panel p-6 flex flex-col items-center justify-between text-center min-h-[360px]">
          <div className="w-full flex justify-between items-center mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-violet-500" />
              Financial Health Score
            </h4>
            <span className="text-[10px] font-bold uppercase text-slate-400">Twin AI</span>
          </div>

          {/* SVG Gauge */}
          <div className="relative w-48 h-28 flex items-end justify-center mb-4">
            <svg width="190" height="100" viewBox="0 0 190 100" className="overflow-visible">
              {/* Arc background */}
              <path 
                d="M10,90 A80,80 0 0,1 180,90" 
                fill="none" 
                stroke="rgba(255,255,255,0.06)" 
                strokeWidth="14" 
                strokeLinecap="round" 
              />
              <path 
                d="M10,90 A80,80 0 0,1 180,90" 
                fill="none" 
                stroke="url(#gradient-health)" 
                strokeWidth="14" 
                strokeLinecap="round" 
                strokeDasharray="267"
                strokeDashoffset={267 - (score / 100) * 267}
                className="transition-all duration-1000 ease-out"
              />
              
              {/* Needle */}
              <g transform="translate(95,90)">
                <line 
                  x1="0" y1="0" x2="-60" y2="0" 
                  stroke="var(--violet-primary)" 
                  strokeWidth="4" 
                  strokeLinecap="round" 
                  transform={`rotate(${needleRotation + 90})`}
                  className="transition-transform duration-1000 ease-out origin-center"
                />
                <circle cx="0" cy="0" r="7" fill="var(--violet-primary)" />
              </g>
              
              <defs>
                <linearGradient id="gradient-health" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute bottom-0 text-center">
              <span className="font-display font-extrabold text-4xl block text-slate-900 dark:text-white">{score}</span>
              <span className={`text-xs font-bold uppercase tracking-wider ${score >= 85 ? 'text-emerald-500' : score >= 65 ? 'text-cyan-500' : 'text-rose-500'}`}>
                {rating}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
            {desc}
          </p>
        </div>

        {/* Recharts trend lines */}
        <div className="glass-panel p-6 lg:col-span-2 min-h-[360px] flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Cash Flow Dynamics</h4>
            <span className="text-[10px] text-slate-400">Weekly Trend Logs</span>
          </div>
          <div className="flex-1 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '10px' }} />
                <Area type="monotone" dataKey="Income" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorInc)" />
                <Area type="monotone" dataKey="Expense" stroke="#ef4444" strokeWidth={2.5} fillOpacity={1} fill="url(#colorExp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Grid 3: Split Section Category Allocation & Action Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Category Breakdown Donut */}
        <div className="glass-panel p-6 min-h-[340px] flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Category Allocation</h4>
            <span className="text-[10px] text-slate-400">Expenses Only</span>
          </div>
          {pieData.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 text-xs">
              <AlertTriangle className="w-8 h-8 mb-2 text-slate-500" />
              <span>No expense records logged.</span>
            </div>
          ) : (
            <div className="flex-1 h-56 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Outflow</span>
                <span className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                  {currency}{expenseTotal.toLocaleString()}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Allocation Ratios & Daily Limit config */}
        <div className="glass-panel p-6 flex flex-col justify-between min-h-[340px]">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Wealth Allocation Plan</h4>
          </div>
          <div className="space-y-4 flex-1 justify-center flex flex-col">
            {/* Savings percentage */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-cyan-500">
                  <PiggyBank className="w-3.5 h-3.5" /> Savings Allocation (40%)
                </span>
                <span>{currency}{savings.toLocaleString()}</span>
              </div>
              <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: '40%' }}></div>
              </div>
            </div>
            
            {/* Investment percentage */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-violet-500">
                  <Coins className="w-3.5 h-3.5" /> Investment Portfolio (35%)
                </span>
                <span>{currency}{investments.toLocaleString()}</span>
              </div>
              <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-violet-500 rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>

            {/* Emergency percentage */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-rose-500">
                  <Landmark className="w-3.5 h-3.5" /> Emergency Reserves (25%)
                </span>
                <span>{currency}{emergencyFund.toLocaleString()}</span>
              </div>
              <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: '25%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Spending Limit widget */}
        <div className="glass-panel p-6 flex flex-col justify-between min-h-[340px]">
          <div>
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Daily Spending Safety Limit</h4>
              <span className="text-[10px] text-slate-400">Self Guard</span>
            </div>
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                Set a cap to receive warnings when daily transaction aggregates exceed safety guidelines.
              </p>
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Safety Limit</span>
                <span className="font-display font-extrabold text-2xl text-violet-500">{currency}{dailyLimit.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="500"
                max="10000"
                step="500"
                value={dailyLimit}
                onChange={(e) => setDailyLimit(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-violet-600 outline-none"
              />
            </div>
          </div>
          
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => handleOpenModal('expense')}
              className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-500/10 active:scale-95 transition-all duration-300"
            >
              <Plus className="w-3.5 h-3.5" /> Log Expense
            </button>
            <button
              onClick={() => handleOpenModal('income')}
              className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10 active:scale-95 transition-all duration-300"
            >
              <Plus className="w-3.5 h-3.5" /> Log Income
            </button>
          </div>
        </div>

      </div>

      {/* Global Quick Add Transaction Overlay Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-lg glass-panel bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 shadow-2xl rounded-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
              <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white">
                Log New {modalType === 'income' ? 'Income' : 'Expense'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-950 dark:hover:text-white"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Title / Desc</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Starbuck's Coffee"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="glass-input"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="glass-input font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="glass-input py-3"
                  >
                    {modalType === 'income' ? (
                      <>
                        <option value="Salary">Salary</option>
                        <option value="Freelance">Freelance</option>
                        <option value="Business">Business</option>
                        <option value="Gift">Gift</option>
                        <option value="Bonus">Bonus</option>
                        <option value="Investments">Investments</option>
                      </>
                    ) : (
                      <>
                        <option value="Food">Food & Dining</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills & Utilities</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Travel">Travel / Transit</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Education">Education</option>
                        <option value="Other">Other</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Transaction Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="glass-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="glass-input py-3"
                  >
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Mood</label>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="glass-input py-3"
                  >
                    <option value="Happy">Happy 😊</option>
                    <option value="Sad">Sad 😢</option>
                    <option value="Excited">Excited 🤩</option>
                    <option value="Stressed">Stressed 😰</option>
                    <option value="Tired">Tired 😴</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Tag / Tagline (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. coffee, commute, gadget"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="glow-btn px-6 py-2.5 text-xs"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
