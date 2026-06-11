// AI Financial Twin - SubscriptionTracker.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { CreditCard, Plus, Trash2, Calendar, AlertTriangle, Sparkles, Check } from 'lucide-react';

const LOGO_EMOJIS = {
  netflix: '🎬', spotify: '🎵', cloud: '☁️', adobe: '🎨', YouTube: '📺', Gym: '🏋️', Internet: '🌐'
};

const SubscriptionTracker = () => {
  const { subscriptions, addSubscription, cancelSubscription, currency } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [nextPayment, setNextPayment] = useState('');
  const [category, setCategory] = useState('Entertainment');
  const [logo, setLogo] = useState('netflix');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !cost || parseFloat(cost) <= 0) return;

    addSubscription({
      name,
      cost: parseFloat(cost),
      frequency: 'monthly',
      nextPayment,
      category,
      logo
    });

    setName('');
    setCost('');
    setNextPayment('');
    setShowAddForm(false);
  };

  const monthlyTotal = subscriptions.reduce((sum, s) => sum + s.cost, 0);
  const yearlyTotal = monthlyTotal * 12;

  const suggestions = [
    { name: 'Adobe Creative Cloud', desc: 'No active usage logged in 30 days. Save ₹4,200/mo by freezing.' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Recurring Subscriptions</h2>
          <p className="text-xs text-slate-400">Track repeating outflows, inspect annual costs, and cancel unused logs.</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="glow-btn text-xs flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" /> Add Subscription
        </button>
      </div>

      {/* Add subscription modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md glass-panel bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 shadow-2xl rounded-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Log Subscription</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-950 dark:hover:text-white"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Provider Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Netflix Premium"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Monthly Cost</label>
                  <input
                    type="number"
                    required
                    placeholder="0"
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                    className="glass-input font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Next Billing Date</label>
                  <input
                    type="date"
                    required
                    value={nextPayment}
                    onChange={(e) => setNextPayment(e.target.value)}
                    className="glass-input text-xs"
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
                    <option value="Entertainment">Entertainment</option>
                    <option value="Cloud Storage">Cloud Storage</option>
                    <option value="Education">Education</option>
                    <option value="Utilities">Utilities</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Logo Icon</label>
                  <select
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    className="glass-input py-3"
                  >
                    <option value="netflix">Netflix 🎬</option>
                    <option value="spotify">Spotify 🎵</option>
                    <option value="cloud">Cloud Storage ☁️</option>
                    <option value="adobe">Adobe Suite 🎨</option>
                  </select>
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
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Summary grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric 1 */}
        <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Monthly Total Cost</span>
          <h3 className="font-display font-extrabold text-3xl text-slate-900 dark:text-white mt-1">
            {currency}{monthlyTotal.toLocaleString()}
          </h3>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Yearly Projected Cost</span>
          <h3 className="font-display font-extrabold text-3xl text-slate-900 dark:text-white mt-1">
            {currency}{yearlyTotal.toLocaleString()}
          </h3>
        </div>

        {/* AI suggestions */}
        <div className="glass-panel p-5 bg-violet-500/10 border border-violet-500/20 flex gap-3 text-xs leading-relaxed text-violet-800 dark:text-violet-400">
          <Sparkles className="w-5 h-5 text-violet-500 flex-shrink-0 animate-pulse" />
          <div>
            <p className="font-bold mb-0.5">Aether Subscriptions recommendation</p>
            {suggestions.map((s, idx) => (
              <p key={idx} className="text-[11px] mt-0.5">
                "We recommend canceling <strong>{s.name}</strong>. {s.desc}"
              </p>
            ))}
          </div>
        </div>

      </div>

      {/* Subscriptions Card grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subscriptions.length === 0 ? (
          <div className="md:col-span-2 glass-panel p-8 text-center text-slate-400">
            <CreditCard className="w-12 h-12 text-slate-500 opacity-40 mx-auto mb-2 animate-pulse" />
            <h4 className="font-bold text-slate-900 dark:text-white">No active subscriptions logged</h4>
          </div>
        ) : (
          subscriptions.map(sub => (
            <div key={sub.id} className="glass-panel p-6 bg-white/50 dark:bg-slate-950/20 flex items-center justify-between gap-4">
              <div className="flex gap-3 items-center">
                <span className="text-3xl">{LOGO_EMOJIS[sub.logo] || '💳'}</span>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">{sub.name}</h4>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-semibold">
                    <Calendar className="w-3 h-3 text-violet-500" />
                    Due: {new Date(sub.nextPayment).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span className="font-display font-extrabold text-sm text-slate-900 dark:text-white">{currency}{sub.cost}/mo</span>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold mt-0.5">{sub.category}</span>
                </div>
                <button
                  onClick={() => cancelSubscription(sub.id)}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-rose-500/10 hover:text-rose-500 text-slate-400 transition-colors"
                  title="Cancel Subscription"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default SubscriptionTracker;
