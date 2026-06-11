// AI Financial Twin - BudgetPlanner.jsx
import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Sliders, Sparkles, Check, Info } from 'lucide-react';

const BUDGET_PRESETS = {
  Food: 0.15,
  Travel: 0.08,
  Shopping: 0.12,
  Bills: 0.15,
  Entertainment: 0.08,
  Investment: 0.20,
  Emergency: 0.12,
  Healthcare: 0.05,
  Education: 0.05
};

const BudgetPlanner = () => {
  const { budgets, updateBudgets, currency } = useApp();
  
  const [totalTarget, setTotalTarget] = useState(60000);
  const [formBudgets, setFormBudgets] = useState({});

  useEffect(() => {
    if (budgets) {
      setFormBudgets(budgets);
    }
  }, [budgets]);

  const handleInputChange = (cat, val) => {
    const num = parseFloat(val) || 0;
    setFormBudgets(prev => ({ ...prev, [cat]: num }));
  };

  const handleAISplit = () => {
    const split = {};
    Object.keys(BUDGET_PRESETS).forEach(cat => {
      split[cat] = Math.round(totalTarget * BUDGET_PRESETS[cat]);
    });
    setFormBudgets(split);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateBudgets(formBudgets);
  };

  const currentAllocationSum = Object.values(formBudgets).reduce((sum, v) => sum + v, 0);
  const remainingAllocation = totalTarget - currentAllocationSum;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div>
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Smart Budget Planner</h2>
        <p className="text-xs text-slate-400">Establish and distribute category boundaries to guide your daily spending safety limit.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Config Panel */}
        <div className="glass-panel p-6 bg-white/60 dark:bg-slate-950/20 lg:col-span-1 flex flex-col justify-between min-h-[400px]">
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Sliders className="w-4 h-4 text-violet-500" />
              General Parameters
            </h4>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Monthly Spending Ceiling</label>
              <input
                type="number"
                value={totalTarget}
                onChange={(e) => setTotalTarget(parseFloat(e.target.value) || 0)}
                className="glass-input font-bold text-lg"
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Click the AI Split button to auto-distribute this target ceiling based on standard low-risk cash flow presets.
            </p>

            <button
              type="button"
              onClick={handleAISplit}
              className="w-full glow-btn text-xs flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 animate-bounce" />
              AI Divide Budget Plan
            </button>
          </div>

          <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Total Allocated:</span>
              <span className="text-slate-950 dark:text-white">{currency}{currentAllocationSum.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Remaining Balance:</span>
              <span className={remainingAllocation < 0 ? 'text-rose-500 font-bold' : 'text-emerald-500 font-bold'}>
                {currency}{remainingAllocation.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Right Category Editor Form */}
        <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 lg:col-span-2">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
            Category Spending Limits
          </h4>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.keys(BUDGET_PRESETS).map(cat => (
                <div key={cat} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                    <span>{cat}</span>
                    <span>({BUDGET_PRESETS[cat] * 100}%)</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-xs text-slate-400 font-bold">{currency}</span>
                    <input
                      type="number"
                      value={formBudgets[cat] || ''}
                      placeholder="0"
                      onChange={(e) => handleInputChange(cat, e.target.value)}
                      className="glass-input pl-8 font-bold"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-slate-100 dark:border-slate-800 pt-4">
              <button
                type="submit"
                className="glow-btn px-8 text-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Save Budget Limits
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
};

export default BudgetPlanner;
