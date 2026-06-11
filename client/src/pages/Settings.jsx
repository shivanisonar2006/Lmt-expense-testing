// AI Financial Twin - Settings.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Settings as SettingsIcon, Shield, Database, RefreshCw, CheckCircle } from 'lucide-react';

const Settings = () => {
  const { 
    theme, setTheme, 
    currency, setCurrency, 
    transactions, showToastNotification 
  } = useApp();

  const [language, setLanguage] = useState('en');
  const [autoSync, setAutoSync] = useState(true);

  const handleBackup = () => {
    // Generate JSON file backup of state
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(transactions));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `Aether_Vault_Backup_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
    showToastNotification('JSON backup file generated.', 'success');
  };

  const handleRestore = () => {
    showToastNotification('Please select JSON file to restore.', 'info');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Vault Settings</h2>
        <p className="text-xs text-slate-400">Configure visual themes, backup protocols, and network syncing configurations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core preferences */}
        <div className="glass-panel p-6 bg-white/60 dark:bg-slate-950/20 lg:col-span-2 space-y-6">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
            System Configuration
          </h4>

          {/* Theme */}
          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-900 text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Visual Interface Theme</p>
              <p className="text-[10px] text-slate-400">Select default layout brightness.</p>
            </div>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="glass-input font-bold max-w-[120px] py-1.5"
            >
              <option value="dark">Dark Theme</option>
              <option value="light">Light Theme</option>
            </select>
          </div>

          {/* Currency */}
          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-900 text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Base Currency Symbol</p>
              <p className="text-[10px] text-slate-400">Calibrates visual balance metrics.</p>
            </div>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="glass-input font-bold max-w-[120px] py-1.5"
            >
              <option value="₹">INR (₹)</option>
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
            </select>
          </div>

          {/* Language */}
          <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-900 text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Default Interface Language</p>
              <p className="text-[10px] text-slate-400">Controls dictionary translations.</p>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="glass-input font-bold max-w-[120px] py-1.5"
            >
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
            </select>
          </div>

          {/* Auto sync */}
          <div className="flex justify-between items-center py-2 text-xs">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Cloud Data Synchronization</p>
              <p className="text-[10px] text-slate-400">Auto update records when connected.</p>
            </div>
            <input
              type="checkbox"
              checked={autoSync}
              onChange={(e) => setAutoSync(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-100 border-slate-300 dark:bg-slate-900 dark:border-slate-800 text-violet-600 focus:ring-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Database backup card */}
        <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 lg:col-span-1 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider block border-b border-slate-100 dark:border-slate-800 pb-2">
              Database Maintenance
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Download a complete JSON snapshot of your local wealth engine logs to restore settings on another node.
            </p>
          </div>

          <div className="space-y-3 mt-6">
            <button
              onClick={handleBackup}
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all flex items-center justify-center gap-1.5"
            >
              <Database className="w-4 h-4" /> Export Backup File
            </button>
            <button
              onClick={handleRestore}
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" /> Import Backup File
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Settings;
