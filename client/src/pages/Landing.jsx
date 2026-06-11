// AI Financial Twin - Landing.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { Sparkles, BrainCircuit, Check, ShieldAlert, Heart, HelpCircle, Mail, MessageSquare } from 'lucide-react';

const Landing = () => {
  const { handleLogin } = useApp();
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);

  const startDemo = async () => {
    // Automatically log in with demo account
    const result = await handleLogin('demo@aether.ai', 'password123');
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const features = [
    { title: 'AI Financial Twin', desc: 'Simulate financial scenarios (salary bumps, asset buying, unemployment) on active projections.', icon: BrainCircuit },
    { title: 'Interactive Analytics', desc: 'Visual charts analyzing categories, goals progress, eco footprints, and daily limits.', icon: Sparkles },
    { title: 'Smart Budgets', desc: 'Set monthly limits and let Aether divide priorities across categories automatically.', icon: ShieldAlert },
  ];

  const pricing = [
    { name: 'Core Engine', price: 'Free', features: ['Real-time expense logs', 'Standard categories & goals', 'Basic data charts', 'CSV exports'], popular: false },
    { name: 'Aether Premium', price: '₹249/mo', features: ['AI Financial Twin simulations', 'Interactive AI Chatbot', 'Smart voice entry & receipt scans', 'Unlimited budgets & goals', 'PDF & Excel exports', 'Auto Cloud-DB sync'], popular: true },
  ];

  const faqs = [
    { q: 'What is a Financial Digital Twin?', a: 'Your Financial Twin is an AI simulation model built from your transaction histories. It allows you to run "What-If" scenarios to project your wealth 12 months into the future.' },
    { q: 'Is my financial data secure?', a: 'Absolutely. Aether uses local sandbox isolation by default. When syncing with our servers, all endpoints use standard JWT tokens and TLS encryption.' },
    { q: 'How does voice expense entry work?', a: 'Simply click the mic button on the sidebar, speak naturally (e.g. "I spent ₹350 on lunch yesterday"), and our NLP parser extracts the values.' }
  ];

  return (
    <div className="bg-slate-550 dark:bg-[#07080d] min-h-screen text-slate-700 dark:text-slate-200 transition-colors duration-300">
      
      {/* Header / Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <span className="font-display font-extrabold text-lg text-slate-900 dark:text-white">AetherFinance</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/auth')}
            className="px-4 py-2 text-sm font-semibold hover:text-violet-500 transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate('/auth?register=true')}
            className="glow-btn px-4 py-2 text-xs"
          >
            Create Account
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center relative">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-violet-600/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 text-xs font-bold mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          MEET YOUR FINANCIAL TWIN
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-slate-900 dark:text-white leading-[1.1] mb-6 max-w-4xl mx-auto tracking-tight">
          Control Your Money with <span className="bg-gradient-to-r from-violet-500 to-cyan-400 -webkit-background-clip: text -webkit-text-fill-color: transparent bg-clip-text text-transparent">Artificial Intelligence</span>
        </h1>
        
        <p className="text-base sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Track expenses, predict future savings, analyze habits, and improve your financial health using predictive models.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => navigate('/auth?register=true')}
            className="w-full sm:w-auto glow-btn px-8 py-3.5 text-sm"
          >
            Get Started
          </button>
          <button 
            onClick={startDemo}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 text-sm font-bold backdrop-blur-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Sparkles className="w-4 h-4 text-violet-500 group-hover:scale-115 transition-transform" />
            Launch Live Demo
          </button>
        </div>

        {/* Hero image preview mock */}
        <div className="mt-16 glass-panel p-2 rounded-2xl max-w-5xl mx-auto relative overflow-hidden border border-slate-200/50 dark:border-slate-800/40 shadow-2xl">
          <div className="bg-slate-100 dark:bg-slate-900/60 rounded-xl overflow-hidden aspect-[16/9] flex items-center justify-center">
            <div className="text-center p-8">
              <BrainCircuit className="w-16 h-16 text-violet-500 mx-auto mb-4 animate-bounce" />
              <h3 className="font-display font-bold text-lg mb-2">Interactive Dashboard Preview</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">Start the live demo to access the interface, customize logs, run what-if queries, and track recurring bills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-slate-100/50 dark:bg-slate-950/40 border-y border-slate-200/30 dark:border-slate-900/40 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="font-display font-extrabold text-4xl text-slate-900 dark:text-white">99.4%</h3>
            <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Prediction Accuracy</p>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-4xl text-slate-900 dark:text-white">₹12.4K</h3>
            <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Avg. Monthly Savings</p>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-4xl text-slate-900 dark:text-white">2.5M+</h3>
            <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Transactions Parsed</p>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-4xl text-slate-900 dark:text-white">&lt;2 sec</h3>
            <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">AI Scan Latency</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">Engineered for wealth growth</h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">Aether integrates advanced NLP and visual parsing models directly on top of your expense logs.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="glass-panel p-6 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/20">
              <div className="w-10 h-10 rounded-lg bg-violet-500/10 text-violet-500 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2 text-slate-900 dark:text-white">{f.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-200/20 dark:border-slate-900/40">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">SaaS Tier Pricing</h2>
          <p className="text-sm text-slate-500">Pick the plan that suits your personal budget mapping.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricing.map((p, idx) => (
            <div 
              key={idx} 
              className={`glass-panel p-8 flex flex-col relative border bg-white/50 dark:bg-slate-950/20
                ${p.popular ? 'border-violet-500 shadow-xl shadow-violet-500/5' : 'border-slate-200 dark:border-slate-800'}
              `}
            >
              {p.popular && (
                <span className="absolute top-4 right-4 bg-violet-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Most Popular
                </span>
              )}
              <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white mb-1">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display font-extrabold text-3xl text-slate-900 dark:text-white">{p.price}</span>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {p.features.map((f, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-xs">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={startDemo}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-300
                  ${p.popular 
                    ? 'glow-btn' 
                    : 'border border-slate-350 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }
                `}
              >
                {p.price === 'Free' ? 'Start Free Tier' : 'Try Premium Free'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordions */}
      <section className="max-w-3xl mx-auto px-6 py-20 border-t border-slate-200/20 dark:border-slate-900/40">
        <h2 className="font-display font-bold text-3xl text-slate-900 dark:text-white text-center mb-10">Frequently Asked</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-panel overflow-hidden border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-950/10">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-4 flex items-center justify-between text-left font-semibold text-sm hover:bg-slate-100/50 dark:hover:bg-slate-900/30 transition-all"
              >
                <span>{faq.q}</span>
                <HelpCircle className={`w-4 h-4 text-violet-500 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="p-4 border-t border-slate-100 dark:border-slate-900/60 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-250 dark:border-slate-900/60 py-8 mt-16 text-center text-xs text-slate-400 dark:text-slate-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 AetherFinance Inc. Built with Google Gemini Agentic SDK.</p>
          <div className="flex gap-4">
            <span className="hover:text-violet-500 cursor-pointer">Privacy</span>
            <span className="hover:text-violet-500 cursor-pointer">Terms</span>
            <span className="hover:text-violet-500 cursor-pointer flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> globally
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
