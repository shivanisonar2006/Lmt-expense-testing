// AI Financial Twin - FinancialTwin.jsx
import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { BrainCircuit, Play, Sparkles, AlertTriangle, Coins, TrendingUp } from 'lucide-react';

const FinancialTwin = () => {
  const { runTwinSimulation, currency } = useApp();
  const [activeScenario, setActiveScenario] = useState('default');
  
  // Simulated Results
  const [results, setResults] = useState({ title: '', alertMessage: '', chartData: [] });

  // Custom sandbox adjustments
  const [customSalaryChange, setCustomSalaryChange] = useState(0);
  const [customPurchase, setCustomPurchase] = useState(0);
  const [customInvestment, setCustomInvestment] = useState(0);

  useEffect(() => {
    handleTriggerSimulation(activeScenario);
  }, [activeScenario]);

  const handleTriggerSimulation = (scenario) => {
    setActiveScenario(scenario);
    const data = runTwinSimulation(scenario);
    setResults(data);
  };

  const handleRunCustomSandbox = () => {
    // Custom sandbox math logic
    const data = runTwinSimulation('default');
    
    // Adjust projection balances
    const adjustedChartData = data.chartData.map((item, idx) => {
      let adjustment = -customPurchase; // Upfront drop
      
      // Monthly compound changes
      let monthlyChange = (customSalaryChange / 100) * 80000 + customInvestment;
      let monthFactor = 0;
      if (idx === 1) monthFactor = 1;
      if (idx === 2) monthFactor = 2;
      if (idx === 3) monthFactor = 3;
      if (idx === 4) monthFactor = 6;
      if (idx === 5) monthFactor = 12;

      let balanceVal = item.Balance + adjustment + (monthlyChange * monthFactor);
      
      return {
        ...item,
        Balance: Math.max(0, Math.round(balanceVal))
      };
    });

    setResults({
      title: 'Custom Sandbox Parameters Simulation',
      alertMessage: `Adjustments applied: Upfront purchase of ${currency}${customPurchase.toLocaleString()}, salary modified by ${customSalaryChange}%, monthly investment increased by ${currency}${customInvestment.toLocaleString()}. Projections recalculated.`,
      chartData: adjustedChartData
    });
  };

  const presets = [
    { id: 'laptop', label: 'Buy MacBook Pro (₹90k)', desc: 'Large one-time expense' },
    { id: 'salary_up', label: 'Salary +20% Bump', desc: 'Accelerate savings rate' },
    { id: 'lose_job', label: 'Lose Job (2 Months)', desc: 'Emergency reserve audit' },
    { id: 'save_5k', label: 'Save Extra ₹5k/mo', desc: 'Compound savings target' },
    { id: 'invest_10k', label: 'Invest Extra ₹10k/mo', desc: 'Build long-term equity' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">AI Financial Twin Simulation</h2>
        <p className="text-xs text-slate-400">Launch predictive What-If queries to simulate wealth paths, goal dates, and security buffers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Presets and Custom Sandbox Panel */}
        <div className="space-y-6 lg:col-span-1">
          {/* Preset Chips */}
          <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20 space-y-4">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider block">Preset What-If Queries</h4>
            
            <div className="space-y-2">
              {presets.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleTriggerSimulation(p.id)}
                  className={`w-full p-3 rounded-xl border text-left text-xs leading-normal transition-all duration-300 flex justify-between items-center group
                    ${activeScenario === p.id
                      ? 'bg-violet-600/15 border-violet-500/30 text-violet-600 dark:text-violet-400 font-bold'
                      : 'bg-transparent border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 hover:border-slate-300/40 dark:hover:border-slate-700/40'
                    }
                  `}
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white group-hover:text-violet-500 transition-colors">{p.label}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{p.desc}</p>
                  </div>
                  <Play className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Sandbox Slider Simulator */}
          <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20 space-y-4">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <BrainCircuit className="w-4 h-4 text-violet-500" />
              Custom Sandbox Simulator
            </h4>

            {/* Slider 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>Salary change</span>
                <span className="text-violet-500 font-bold">{customSalaryChange > 0 ? '+' : ''}{customSalaryChange}%</span>
              </div>
              <input
                type="range"
                min="-50"
                max="100"
                step="5"
                value={customSalaryChange}
                onChange={(e) => setCustomSalaryChange(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded appearance-none cursor-pointer accent-violet-600 outline-none"
              />
            </div>

            {/* Slider 2 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>Large luxury Purchase</span>
                <span className="text-violet-500 font-bold">{currency}{customPurchase.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="250000"
                step="10000"
                value={customPurchase}
                onChange={(e) => setCustomPurchase(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded appearance-none cursor-pointer accent-violet-600 outline-none"
              />
            </div>

            {/* Slider 3 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>Monthly Investment</span>
                <span className="text-violet-500 font-bold">{currency}{customInvestment.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="0"
                max="50000"
                step="2500"
                value={customInvestment}
                onChange={(e) => setCustomInvestment(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded appearance-none cursor-pointer accent-violet-600 outline-none"
              />
            </div>

            <button
              onClick={handleRunCustomSandbox}
              className="w-full glow-btn text-xs py-2"
            >
              Recalculate Projections
            </button>
          </div>
        </div>

        {/* Visual Line charts and AI warning panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chart Card */}
          <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 min-h-[380px] flex flex-col justify-between">
            <div>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{results.title || 'Net Wealth Projections'}</h4>
              <span className="text-[10px] text-slate-400 mt-0.5 block">Estimated trajectory over 12 months</span>
            </div>
            
            <div className="flex-1 h-64 mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={results.chartData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '10px' }} />
                  <Line type="monotone" dataKey="Balance" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Analysis alerts block */}
          {results.alertMessage && (
            <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex gap-3 text-xs leading-relaxed text-violet-800 dark:text-violet-400 animate-in slide-in-from-bottom-2 duration-300">
              <Sparkles className="w-5 h-5 text-violet-500 flex-shrink-0 animate-pulse" />
              <div>
                <p className="font-bold mb-0.5">Twin AI Core Analysis Recommendation</p>
                <p>{results.alertMessage}</p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default FinancialTwin;
