// AI Financial Twin - Navbar.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Sun, Moon, Bell, BellOff, X, Coins, Sparkles } from 'lucide-react';

const Navbar = () => {
  const { 
    theme, setTheme, 
    currency, setCurrency, 
    notifications, localMode 
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const activeNotifs = notifications.slice(0, 5); // Display top 5

  return (
    <header className="sticky top-0 z-20 w-full bg-slate-50/50 dark:bg-[#07080d]/60 backdrop-blur-md border-b border-slate-200/40 dark:border-slate-800/40 px-4 md:px-8 py-4 flex items-center justify-between">
      {/* Search Bar Placeholder or Title */}
      <div className="flex items-center gap-3">
        {localMode && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Sparkles className="w-3 h-3 animate-pulse" />
            LOCAL DEMO ACTIVE
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Currency Switcher */}
        <div className="relative flex items-center">
          <Coins className="absolute left-2.5 w-4 h-4 text-slate-400" />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="pl-8 pr-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none cursor-pointer hover:border-violet-500/30 transition-all duration-300"
          >
            <option value="₹">INR (₹)</option>
            <option value="$">USD ($)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
          </select>
        </div>

        {/* Theme Toggler */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-violet-500 hover:border-violet-500/30 transition-all duration-300"
          title="Toggle UI Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Icon with Indicator */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-violet-500 hover:border-violet-500/30 transition-all duration-300"
            title="Aether Logs Center"
          >
            <Bell className="w-4 h-4" />
            {notifications.length > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-slate-50 dark:border-[#07080d]" />
            )}
          </button>

          {/* Notifications Drawer Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Alerts Center</h4>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {activeNotifs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-6 text-slate-400 dark:text-slate-500 text-center">
                  <BellOff className="w-8 h-8 mb-2 opacity-40 animate-bounce" />
                  <p className="text-xs font-semibold">No alerts active</p>
                  <p className="text-[10px] opacity-75">All spending targets healthy.</p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-72 overflow-y-auto">
                  {activeNotifs.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`p-2.5 rounded-xl border text-xs leading-relaxed transition-all duration-300
                        ${notif.type === 'danger' 
                          ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
                          : notif.type === 'warning'
                          ? 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                          : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-500'
                        }
                      `}
                    >
                      <p className="font-bold mb-0.5">{notif.title}</p>
                      <p className="text-slate-500 dark:text-slate-400 text-[10px]">{notif.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
