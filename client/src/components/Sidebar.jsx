// AI Financial Twin - Sidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { 
  Compass, LayoutDashboard, History, Sliders, Shield, 
  Settings, User, LogOut, Sparkles, BrainCircuit, ScanLine, 
  Mic, QrCode, ShieldAlert, Award, Leaf, CalendarRange, 
  CreditCard, Menu, X 
} from 'lucide-react';

const Sidebar = () => {
  const { handleLogout, user } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, category: 'Core' },
    { name: 'Transactions', path: '/transactions', icon: History, category: 'Core' },
    { name: 'Budgets', path: '/budgets', icon: Sliders, category: 'Core' },
    { name: 'Subscriptions', path: '/subscriptions', icon: CreditCard, category: 'Core' },

    { name: 'AI Insights', path: '/insights', icon: Sparkles, category: 'AI Intelligence' },
    { name: 'Financial Twin', path: '/twin', icon: BrainCircuit, category: 'AI Intelligence' },
    { name: 'Receipt Scanner', path: '/scanner', icon: ScanLine, category: 'AI Intelligence' },
    { name: 'Voice Expense', path: '/voice', icon: Mic, category: 'AI Intelligence' },

    { name: 'Split Bills', path: '/split', icon: QrCode, category: 'Social & Goals' },
    { name: 'Goals', path: '/goals', icon: Shield, category: 'Social & Goals' },
    { name: 'Challenges', path: '/challenges', icon: Award, category: 'Social & Goals' },
    { name: 'Carbon Tracker', path: '/carbon', icon: Leaf, category: 'Social & Goals' },

    { name: 'Settings', path: '/settings', icon: Settings, category: 'Preferences' },
    { name: 'Profile', path: '/profile', icon: User, category: 'Preferences' }
  ];

  // Group items by category
  const categories = ['Core', 'AI Intelligence', 'Social & Goals', 'Preferences'];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-900/40 dark:bg-[#0c0e17]/60 backdrop-blur-xl border-r border-slate-200/40 dark:border-slate-800/40 p-5 text-slate-700 dark:text-slate-300">
      {/* Brand logo */}
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20 text-white">
          <Compass className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <h2 className="font-display font-extrabold text-base tracking-tight text-slate-950 dark:text-white leading-tight">
            Aether<span className="text-violet-500">Twin</span>
          </h2>
          <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-400 dark:text-slate-500">Next Gen SaaS</span>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-6">
        {categories.map(cat => (
          <div key={cat} className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase block px-3 mb-2">
              {cat}
            </span>
            <div className="space-y-1">
              {navigationItems.filter(item => item.category === cat).map(item => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-violet-600/15 to-cyan-500/10 text-violet-600 dark:text-violet-400 border-l-4 border-violet-500 shadow-sm shadow-violet-500/5' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-950 dark:hover:text-white'
                    }
                  `}
                >
                  <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* User Footer Panel */}
      <div className="border-t border-slate-200/40 dark:border-slate-800/40 pt-4 mt-6">
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-violet-600/10 border border-violet-500/20 flex items-center justify-center font-display font-bold text-violet-500 text-sm">
              {user?.name ? user.name[0] : 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold truncate text-slate-900 dark:text-white leading-tight">{user?.name || 'Guest User'}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate leading-tight">{user?.email || 'offline'}</p>
            </div>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-500/10 transition-all duration-300"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Trigger Bar */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2.5 rounded-xl bg-slate-950/20 backdrop-blur-md border border-white/5 dark:bg-slate-900/50 text-slate-800 dark:text-white"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Overlay Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-30 flex">
          <div className="w-72 h-full">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        </div>
      )}

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:block w-72 h-screen sticky top-0 flex-shrink-0">
        <SidebarContent />
      </aside>
    </>
  );
};

export default Sidebar;
