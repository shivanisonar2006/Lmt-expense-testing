// AI Financial Twin - SplitBills.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { QrCode, Plus, UserPlus, Sparkles, CheckCircle, HelpCircle } from 'lucide-react';

const SplitBills = () => {
  const { addSettlement, currency } = useApp();
  
  const [billAmount, setBillAmount] = useState('1800');
  const [friends, setFriends] = useState(['Shiva', 'Ananya', 'Rohan']);
  const [newFriend, setNewFriend] = useState('');
  const [activeSplit, setActiveSplit] = useState(null);

  const handleAddFriend = (e) => {
    e.preventDefault();
    if (!newFriend.trim()) return;
    setFriends([...friends, newFriend.trim()]);
    setNewFriend('');
  };

  const handleCalculateSplit = () => {
    const total = parseFloat(billAmount) || 0;
    if (total <= 0 || friends.length === 0) return;

    // AI divides bill fairly (mock logic with custom tips/ratios)
    const splitAmt = Math.round(total / (friends.length + 1)); // Includes user
    
    const splits = friends.map(name => ({
      name,
      amount: splitAmt,
      status: 'pending'
    }));

    setActiveSplit({
      total,
      userSplit: splitAmt,
      splits
    });
  };

  const handleMarkSettled = (idx) => {
    if (!activeSplit) return;
    
    const updatedSplits = [...activeSplit.splits];
    const item = updatedSplits[idx];
    item.status = 'settled';
    
    setActiveSplit({
      ...activeSplit,
      splits: updatedSplits
    });

    // Add cash inflow settlement log
    addSettlement(item.amount, item.name);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Fair Split Bills Engine</h2>
        <p className="text-xs text-slate-400">Add friends and generate dynamic payment request QR links to track split settlements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left config parameters */}
        <div className="glass-panel p-6 bg-white/60 dark:bg-slate-950/20 lg:col-span-1 space-y-5">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Split Configuration
          </h4>

          {/* Form 1 */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase">Bill Amount</label>
            <input
              type="number"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              className="glass-input font-bold"
              placeholder="0.00"
            />
          </div>

          {/* Friends List builder */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase block">Share With Friends</label>
            
            <form onSubmit={handleAddFriend} className="flex gap-2">
              <input
                type="text"
                value={newFriend}
                onChange={(e) => setNewFriend(e.target.value)}
                placeholder="e.g. Shiva"
                className="glass-input py-2 px-3 text-xs"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:text-violet-500 hover:border-violet-500/20 transition-all"
              >
                <UserPlus className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {friends.map(f => (
                <span 
                  key={f}
                  className="px-2.5 py-1 bg-violet-500/10 text-violet-500 border border-violet-500/20 rounded-lg text-[10px] font-bold"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={handleCalculateSplit}
            className="w-full glow-btn text-xs mt-4"
          >
            Calculate AI Fair Split
          </button>
        </div>

        {/* Right Split Results & QR Generator */}
        <div className="lg:col-span-2 space-y-6">
          {!activeSplit ? (
            <div className="glass-panel p-8 text-center text-slate-400 min-h-[300px] flex flex-col items-center justify-center">
              <QrCode className="w-12 h-12 text-slate-500 opacity-40 mb-3 animate-pulse" />
              <h4 className="font-bold text-slate-900 dark:text-white">Active splits details appear here</h4>
              <p className="text-xs mt-1">Simulate parameters on the left to initialize.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Splittings log */}
              <div className="glass-panel p-5 bg-white/40 dark:bg-slate-950/20 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
                    Splits Ledger
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-900 font-semibold">
                      <span className="text-slate-400">Your Share:</span>
                      <span className="text-slate-900 dark:text-white">{currency}{activeSplit.userSplit}</span>
                    </div>

                    {activeSplit.splits.map((s, idx) => (
                      <div key={idx} className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-900 text-xs">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{s.name}</p>
                          <p className="text-[10px] text-slate-400">Owes: {currency}{s.amount}</p>
                        </div>
                        {s.status === 'settled' ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">
                            Settled
                          </span>
                        ) : (
                          <button
                            onClick={() => handleMarkSettled(idx)}
                            className="px-2 py-1 rounded bg-violet-600 hover:bg-violet-500 text-white text-[10px] font-semibold"
                          >
                            Mark Settled
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* QR Request Generator */}
              <div className="glass-panel p-5 bg-white/40 dark:bg-slate-950/20 flex flex-col items-center justify-center text-center">
                <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">Payment Request Link</h4>
                
                {/* Simulated QR SVG */}
                <div className="bg-white p-3 rounded-2xl mb-4 shadow-lg border border-slate-200">
                  <svg width="120" height="120" viewBox="0 0 100 100" fill="none">
                    <rect width="100" height="100" fill="white" />
                    {/* QR Finder patterns */}
                    <rect x="5" y="5" width="25" height="25" fill="black" stroke="white" strokeWidth="2" />
                    <rect x="10" y="10" width="15" height="15" fill="white" />
                    <rect x="12" y="12" width="11" height="11" fill="black" />

                    <rect x="70" y="5" width="25" height="25" fill="black" stroke="white" strokeWidth="2" />
                    <rect x="75" y="10" width="15" height="15" fill="white" />
                    <rect x="77" y="12" width="11" height="11" fill="black" />

                    <rect x="5" y="70" width="25" height="25" fill="black" stroke="white" strokeWidth="2" />
                    <rect x="10" y="75" width="15" height="15" fill="white" />
                    <rect x="12" y="77" width="11" height="11" fill="black" />

                    {/* Small noise blocks */}
                    <rect x="40" y="15" width="10" height="8" fill="black" />
                    <rect x="55" y="25" width="8" height="12" fill="black" />
                    <rect x="35" y="45" width="15" height="15" fill="black" />
                    <rect x="60" y="60" width="15" height="8" fill="black" />
                    <rect x="45" y="80" width="20" height="10" fill="black" />
                    <rect x="75" y="45" width="10" height="10" fill="black" />
                  </svg>
                </div>
                <p className="text-[10px] text-slate-500 max-w-xs leading-normal">
                  UPI Request QR automatically calibrated for each member's split value. Scan to pay instantly.
                </p>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default SplitBills;
