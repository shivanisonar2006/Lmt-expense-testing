// AI Financial Twin - Profile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { User, ShieldAlert, Sparkles, Check } from 'lucide-react';

const Profile = () => {
  const { user, resetAllData, handleLogout } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || 'Demo User');
  const [email, setEmail] = useState(user?.email || 'demo@aether.ai');
  const [occupation, setOccupation] = useState('Senior Product Engineer');
  const [salary, setSalary] = useState('80000');

  const [password, setPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setSuccessMsg('Profile properties updated.');
    setTimeout(() => setSuccessMsg(''), 2500);
  };

  const handleWipeData = () => {
    resetAllData();
    handleLogout();
    navigate('/');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Vault Profile</h2>
        <p className="text-xs text-slate-400">Manage your credentials, job parameters, and structural baseline salary benchmarks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Avatar panel */}
        <div className="glass-panel p-6 bg-white/60 dark:bg-slate-950/20 lg:col-span-1 flex flex-col items-center justify-center text-center min-h-[300px]">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center font-display font-extrabold text-white text-3xl mb-4 shadow-lg shadow-violet-500/25">
            {name ? name[0] : 'U'}
          </div>
          <h4 className="font-display font-bold text-base text-slate-900 dark:text-white leading-tight">{name}</h4>
          <span className="text-[10px] text-slate-400 mt-1 uppercase font-semibold">{occupation}</span>

          <div className="mt-8 border-t border-slate-150 dark:border-slate-800/60 pt-4 w-full text-[10px] text-slate-400 leading-normal">
            Account Node: Sandbox Guest
          </div>
        </div>

        {/* Right configuration forms */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
              Edit Profile Parameters
            </h4>

            {successMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold text-center flex items-center justify-center gap-1.5 animate-in slide-in-from-top-2 duration-200">
                <Check className="w-4 h-4" /> {successMsg}
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="glass-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Occupation</label>
                  <input
                    type="text"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    className="glass-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Monthly Salary</label>
                  <input
                    type="number"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="glass-input font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="glow-btn px-6 text-xs"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>

          {/* Delete card */}
          <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 border-l-4 border-rose-500">
            <div className="flex gap-4 items-start">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500 mt-0.5">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Delete Vault Records</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal max-w-lg">
                  Wipes all custom transaction lists, active category budgets, and savings goals from both local storage cache and synced DB servers.
                </p>
                <button
                  onClick={handleWipeData}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-500/15 transition-all duration-300"
                >
                  Wipe & Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Profile;
