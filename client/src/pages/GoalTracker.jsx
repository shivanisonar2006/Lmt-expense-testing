// AI Financial Twin - GoalTracker.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Target, Plus, Trash2, Calendar, ShieldAlert, Award } from 'lucide-react';

const GOAL_ICONS = {
  Laptop: '💻', Bike: '🚲', Car: '🚗', Trip: '✈️', House: '🏠',
  Phone: '📱', Wedding: '💍', 'Emergency Fund': '🛡️'
};

const GoalTracker = () => {
  const { goals, addGoal, deleteGoal, updateGoalProgress, currency } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('');
  const [category, setCategory] = useState('Laptop');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !target || parseFloat(target) <= 0) return;

    addGoal({
      title,
      target: parseFloat(target),
      current: parseFloat(current || 0),
      category,
      date
    });

    // Reset Form
    setTitle('');
    setTarget('');
    setCurrent('');
    setDate('');
    setShowAddForm(false);
  };

  // Helper: Calculate monthly required savings
  const getMonthlyRequired = (target, current, targetDateStr) => {
    const remaining = target - current;
    if (remaining <= 0) return 0;

    const targetDate = new Date(targetDateStr);
    const today = new Date();
    
    // Difference in months
    const diffTime = Math.abs(targetDate - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.max(1, Math.round(diffDays / 30));

    return Math.round(remaining / months);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Savings Targets</h2>
          <p className="text-xs text-slate-400">Define financial objectives and track timeline milestones.</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="glow-btn text-xs flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" /> Define Goal
        </button>
      </div>

      {/* Add form overlay */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md glass-panel bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 shadow-2xl rounded-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Create Savings Goal</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-950 dark:hover:text-white"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Goal Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. New Work Desk"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Target Amount</label>
                  <input
                    type="number"
                    required
                    placeholder="0"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    className="glass-input font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Starting Reserves</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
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
                    <option value="Laptop">Laptop 💻</option>
                    <option value="Bike">Bike 🚲</option>
                    <option value="Car">Car 🚗</option>
                    <option value="Trip">Trip ✈️</option>
                    <option value="House">House 🏠</option>
                    <option value="Phone">Phone 📱</option>
                    <option value="Wedding">Wedding 💍</option>
                    <option value="Emergency Fund">Emergency Fund 🛡️</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Target Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="glass-input text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="glow-btn px-6 py-2.5 text-xs"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Goal list grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.length === 0 ? (
          <div className="md:col-span-2 glass-panel p-8 text-center text-slate-400">
            <Target className="w-12 h-12 text-slate-500 opacity-40 mx-auto mb-3 animate-pulse" />
            <h4 className="font-bold text-slate-900 dark:text-white">No Savings Targets Set</h4>
            <p className="text-xs mt-1">Add a goal to begin mapping timeline requirements.</p>
          </div>
        ) : (
          goals.map(g => {
            const pct = Math.round((g.current / g.target) * 100);
            const reqMonthly = getMonthlyRequired(g.target, g.current, g.date);
            const isCompleted = g.current >= g.target;

            return (
              <div key={g.id} className="glass-panel p-6 bg-white/50 dark:bg-slate-950/20 flex flex-col justify-between min-h-[220px]">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3">
                    <span className="text-2xl">{GOAL_ICONS[g.category] || '🎯'}</span>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">{g.title}</h4>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-semibold">
                        <Calendar className="w-3 h-3 text-violet-500" />
                        Target: {new Date(g.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteGoal(g.id)}
                    className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Progress info */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-400">Saved:</span>
                      <span className="text-slate-950 dark:text-white">
                        {currency}{g.current.toLocaleString()} of {currency}{g.target.toLocaleString()} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'bg-emerald-500' : 'bg-gradient-to-r from-violet-500 to-cyan-400'}`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>
                  </div>

                  {/* Manual adjustment slider */}
                  {!isCompleted && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Increment progress</span>
                      <input
                        type="range"
                        min="0"
                        max={g.target}
                        step={Math.round(g.target / 20)}
                        value={g.current}
                        onChange={(e) => updateGoalProgress(g.id, e.target.value)}
                        className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded appearance-none cursor-pointer accent-violet-600 outline-none"
                      />
                    </div>
                  )}

                  {/* Goal stats footer */}
                  <div className="border-t border-slate-100 dark:border-slate-800/60 pt-3 flex justify-between text-[10px] font-bold uppercase tracking-wider">
                    {isCompleted ? (
                      <span className="text-emerald-500 flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> Target Achieved!
                      </span>
                    ) : (
                      <>
                        <span className="text-slate-400">Monthly Required:</span>
                        <span className="text-violet-500">{currency}{reqMonthly.toLocaleString()}/mo</span>
                      </>
                    )}
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default GoalTracker;
