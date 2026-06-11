// AI Financial Twin - AIInsights.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Brain, Smile, Activity, AlertTriangle, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';

const MOOD_COLORS = {
  Happy: '#10b981', Sad: '#3b82f6', Angry: '#ef4444',
  Excited: '#ec4899', Stressed: '#f59e0b', Tired: '#6b7280'
};

const AIInsights = () => {
  const { transactions, currency } = useApp();
  const [selectedMood, setSelectedMood] = useState('Happy');

  // --- MOCK SPENDING COMPUTATIONS ---
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

  // 1. Biggest Single Expense
  let biggestExpense = { desc: 'None', amount: 0 };
  expenses.forEach(e => {
    if (e.amount > biggestExpense.amount) {
      biggestExpense = e;
    }
  });

  // 2. Average Daily Outgoings
  const avgDaily = expenses.length > 0 ? Math.round(totalExpenses / 30) : 0;

  // 3. Mood Correlation Allocation
  const moodSpent = {};
  expenses.forEach(e => {
    const mood = e.mood || 'Happy';
    moodSpent[mood] = (moodSpent[mood] || 0) + e.amount;
  });

  const moodPieData = Object.keys(moodSpent).map(mood => ({
    name: mood,
    value: moodSpent[mood],
    color: MOOD_COLORS[mood] || '#6b7280'
  }));

  // Analyze top spending mood
  let topMoodName = 'None';
  let topMoodVal = 0;
  Object.keys(moodSpent).forEach(m => {
    if (moodSpent[m] > topMoodVal) {
      topMoodVal = moodSpent[m];
      topMoodName = m;
    }
  });
  
  const topMoodPct = totalExpenses > 0 ? Math.round((topMoodVal / totalExpenses) * 100) : 0;

  // Smart suggestions
  const suggestions = [
    { title: 'Liquidity Safeguard', desc: 'Maintain 3 months of basic expenses in high-yield liquid vaults to hedge inflation swings.' },
    { title: 'Emotional Spending Freeze', desc: `You spent ${topMoodPct}% of your capital when feeling ${topMoodName}. Set a 24-hour cooling window before making purchases during these emotional peaks.` },
    { title: 'Subscription Check', desc: 'Cancel subscriptions that you have not logged interactions with over the past 45 days.' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">AI Financial Intelligence</h2>
        <p className="text-xs text-slate-400">Discover behavioral patterns and emotional spending drivers inside your transaction ledger.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Statistics highlights */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20 space-y-5">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider block">Audits & Parameters</h4>
            
            {/* Stat 1 */}
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/40">
              <span className="text-xs text-slate-500 font-semibold">Biggest Outflow Item</span>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 dark:text-white">{biggestExpense.desc}</p>
                <p className="text-[10px] text-rose-500 font-bold">{currency}{biggestExpense.amount.toLocaleString()}</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800/40">
              <span className="text-xs text-slate-500 font-semibold">Average Daily Outgoings</span>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{currency}{avgDaily.toLocaleString()}/day</p>
            </div>

            {/* Stat 3 */}
            <div className="flex justify-between items-center py-2">
              <span className="text-xs text-slate-500 font-semibold">Top Emotional Trigger</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">
                {topMoodName} ({topMoodPct}%)
              </span>
            </div>
          </div>

          {/* Risk assessment card */}
          <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20 relative overflow-hidden bg-gradient-to-tr from-violet-600/5 to-cyan-500/5">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider">Aether Risk Score</h4>
              <Activity className="w-4 h-4 text-violet-500" />
            </div>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-display font-extrabold text-4xl text-slate-950 dark:text-white">Medium</span>
              <span className="text-xs text-amber-500 font-bold">Moderate Exposure</span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Your investment-to-income ratio (20%) is stable. However, category budget overruns indicate weak cash flow buffers.
            </p>
          </div>
        </div>

        {/* Mood spending details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Mood Donut Chart */}
            <div className="glass-panel p-5 bg-white/40 dark:bg-slate-950/20 flex flex-col justify-between min-h-[300px]">
              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Mood Analytics</h4>
                <span className="text-[10px] text-slate-400 block mt-0.5">Wealth outflows split by mood triggers</span>
              </div>
              
              {moodPieData.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-slate-400 text-xs">
                  No mood correlation data logged yet.
                </div>
              ) : (
                <div className="flex-1 h-44 relative flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={moodPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {moodPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ fontSize: '10px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute text-center">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Top trigger</span>
                    <span className="font-display font-bold text-sm block text-slate-900 dark:text-white">{topMoodName}</span>
                  </div>
                </div>
              )}
            </div>

            {/* AI analysis card response */}
            <div className="glass-panel p-5 bg-white/40 dark:bg-slate-950/20 flex flex-col justify-between min-h-[300px]">
              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Mood Synthesis</h4>
                <span className="text-[10px] text-slate-400 block mt-0.5">Dynamic behavioral reporting</span>
              </div>

              <div className="flex-1 flex items-center justify-center py-4">
                {totalExpenses === 0 ? (
                  <p className="text-xs text-slate-400 text-center">Please input transaction parameters containing custom moods.</p>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-amber-500">
                      <Brain className="w-5 h-5 animate-pulse" />
                      <span className="font-bold text-xs">Psychological Pattern Flagged</span>
                    </div>
                    <p className="text-xs leading-normal text-slate-500 dark:text-slate-400">
                      "Our modeling shows you spend <strong>{topMoodPct}%</strong> of your funds when feeling <strong>{topMoodName}</strong>. This corresponds with high spending in <strong>Entertainment & Shopping</strong> categories."
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800/60 pt-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                Updated minutes ago
              </div>
            </div>

          </div>

          {/* Recommendations block list */}
          <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 space-y-4">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-150 dark:border-slate-800 pb-2">
              Aether Actionable Insights
            </h4>
            <div className="space-y-3">
              {suggestions.map((s, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-900/40 border border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-all duration-300">
                  <div className="w-6 h-6 rounded-lg bg-violet-600/10 text-violet-500 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white">{s.title}</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AIInsights;
