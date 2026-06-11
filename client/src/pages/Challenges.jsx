// AI Financial Twin - Challenges.jsx
import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Award, Zap, ShieldAlert, Sparkles, CheckCircle } from 'lucide-react';

const Challenges = () => {
  const { challenges } = useApp();

  // Compute total XP stats
  const totalXpEarned = challenges
    .filter(c => c.status === 'completed')
    .reduce((sum, c) => sum + c.xp, 0);

  const level = Math.floor(totalXpEarned / 100) + 1;
  const currentLvlXp = totalXpEarned % 100;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4 flex justify-between items-center">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Gamified Wealth Challenges</h2>
          <p className="text-xs text-slate-400">Adopt behavioral habit filters and earn badges, XP tokens, and streak bonuses.</p>
        </div>
        
        {/* User stats widget */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">Level {level} Auditor</p>
            <p className="text-[10px] text-slate-400 leading-tight">{currentLvlXp}/100 XP</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-yellow-500/20 text-slate-900">
            <Zap className="w-5 h-5 fill-slate-900" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column Active list */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Active Challenges
          </h4>
          
          <div className="space-y-4">
            {challenges.map(c => {
              const pct = Math.round((c.currentStreak / c.targetStreak) * 100);
              const isCompleted = c.status === 'completed';

              return (
                <div key={c.id} className="glass-panel p-5 bg-white/50 dark:bg-slate-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{c.title}</span>
                      {isCompleted && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[9px] font-bold">
                          Done
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{c.desc}</p>
                    
                    {/* Progress bar */}
                    <div className="pt-2 space-y-1">
                      <div className="flex justify-between text-[9px] font-bold text-slate-400">
                        <span>Streak: {c.currentStreak}/{c.targetStreak} days</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-violet-600'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-end gap-3 justify-between w-full sm:w-auto flex-shrink-0">
                    <div className="text-right">
                      <span className="text-[9px] font-bold text-slate-400 uppercase block">XP Reward</span>
                      <span className="text-xs font-bold text-violet-500">{c.xp} XP</span>
                    </div>
                    <span className="text-xs bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-lg font-bold">
                      {c.badge}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right rewards panel */}
        <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
              Vault Achievements
            </h4>
            
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40 text-center space-y-1.5">
                <span className="text-xl block">☕</span>
                <p className="text-[10px] font-bold text-slate-400 leading-tight">Coffee Master</p>
                <span className="text-[8px] bg-slate-200/50 dark:bg-slate-800/40 px-1.5 py-0.5 rounded text-slate-400">Locked</span>
              </div>

              <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-center space-y-1.5">
                <span className="text-xl block">🌱</span>
                <p className="text-[10px] font-bold text-emerald-500 leading-tight">Eco Rider</p>
                <span className="text-[8px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded border border-emerald-500/20">Unlocked</span>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40 text-center space-y-1.5 opacity-60">
                <span className="text-xl block">🛡️</span>
                <p className="text-[10px] font-bold text-slate-400 leading-tight">Wealth Shield</p>
                <span className="text-[8px] bg-slate-200/50 dark:bg-slate-800/40 px-1.5 py-0.5 rounded text-slate-400">Locked</span>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40 text-center space-y-1.5 opacity-60">
                <span className="text-xl block">🏠</span>
                <p className="text-[10px] font-bold text-slate-400 leading-tight">Estate Builder</p>
                <span className="text-[8px] bg-slate-200/50 dark:bg-slate-800/40 px-1.5 py-0.5 rounded text-slate-400">Locked</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800/60 pt-3 text-[10px] text-slate-400 leading-relaxed text-center">
            Complete tasks to expand your portfolio and unlock specialized badging badges.
          </div>
        </div>

      </div>

    </div>
  );
};

export default Challenges;
