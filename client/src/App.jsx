// AI Financial Twin - App.jsx
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext.jsx';

// Components
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import FloatingBot from './components/FloatingBot.jsx';

// Pages
import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Transactions from './pages/Transactions.jsx';
import BudgetPlanner from './pages/BudgetPlanner.jsx';
import GoalTracker from './pages/GoalTracker.jsx';
import FinancialTwin from './pages/FinancialTwin.jsx';
import AIInsights from './pages/AIInsights.jsx';
import ReceiptScanner from './pages/ReceiptScanner.jsx';
import VoiceExpense from './pages/VoiceExpense.jsx';
import SplitBills from './pages/SplitBills.jsx';
import Challenges from './pages/Challenges.jsx';
import CarbonTracker from './pages/CarbonTracker.jsx';
import SubscriptionTracker from './pages/SubscriptionTracker.jsx';
import Settings from './pages/Settings.jsx';
import Profile from './pages/Profile.jsx';

function App() {
  const { user } = useApp();

  // Layout wrapper for authenticated pages
  const DashboardLayout = ({ children }) => {
    if (!user) {
      return <Navigate to="/auth" replace />;
    }
    return (
      <div className="flex min-h-screen bg-slate-50 dark:bg-[#07080d] transition-colors duration-300">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 max-w-[1600px] mx-auto w-full">
            {children}
          </main>
          <FloatingBot />
        </div>
      </div>
    );
  };

  return (
    <Router>
      <div className="min-h-screen relative overflow-hidden">
        {/* Animated ambient background blobs */}
        <div className="ambient-glow">
          <div className="ambient-blob w-[500px] h-[500px] bg-violet-600/10 dark:bg-violet-600/20 top-[-100px] left-[-100px]" />
          <div className="ambient-blob w-[450px] h-[450px] bg-cyan-500/10 dark:bg-cyan-500/20 bottom-[-100px] right-[-100px]" />
        </div>

        <Routes>
          {/* Public Landing Route */}
          <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
          
          {/* Auth Route */}
          <Route path="/auth" element={user ? <Navigate to="/dashboard" replace /> : <Auth />} />

          {/* Authenticated Application Routes */}
          <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/transactions" element={<DashboardLayout><Transactions /></DashboardLayout>} />
          <Route path="/budgets" element={<DashboardLayout><BudgetPlanner /></DashboardLayout>} />
          <Route path="/goals" element={<DashboardLayout><GoalTracker /></DashboardLayout>} />
          <Route path="/twin" element={<DashboardLayout><FinancialTwin /></DashboardLayout>} />
          <Route path="/insights" element={<DashboardLayout><AIInsights /></DashboardLayout>} />
          <Route path="/scanner" element={<DashboardLayout><ReceiptScanner /></DashboardLayout>} />
          <Route path="/voice" element={<DashboardLayout><VoiceExpense /></DashboardLayout>} />
          <Route path="/split" element={<DashboardLayout><SplitBills /></DashboardLayout>} />
          <Route path="/challenges" element={<DashboardLayout><Challenges /></DashboardLayout>} />
          <Route path="/carbon" element={<DashboardLayout><CarbonTracker /></DashboardLayout>} />
          <Route path="/subscriptions" element={<DashboardLayout><SubscriptionTracker /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
          <Route path="/profile" element={<DashboardLayout><Profile /></DashboardLayout>} />

          {/* Fallback Redirection */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
