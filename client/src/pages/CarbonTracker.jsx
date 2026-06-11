// AI Financial Twin - CarbonTracker.jsx
import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Leaf, Award, HelpCircle, Activity, Lightbulb } from 'lucide-react';

const CarbonTracker = () => {
  const { transactions } = useApp();

  // Estimate Carbon Footprint based on spending
  const expenses = transactions.filter(t => t.type === 'expense');
  
  let co2Total = 0;
  let co2Travel = 0;
  let co2Shopping = 0;
  let co2Food = 0;

  expenses.forEach(e => {
    // Basic coefficients: kg of CO2 per Rupee/currency unit
    if (e.category === 'Travel') {
      const co2 = Math.round(e.amount * 0.15); // High factor
      co2Travel += co2;
      co2Total += co2;
    } else if (e.category === 'Shopping') {
      const co2 = Math.round(e.amount * 0.08); // Med factor
      co2Shopping += co2;
      co2Total += co2;
    } else if (e.category === 'Food') {
      const co2 = Math.round(e.amount * 0.04); // Low factor
      co2Food += co2;
      co2Total += co2;
    }
  });

  const greenAlternatives = [
    { title: 'Cycle / Walk for commutes', desc: 'Saves ₹2,500 monthly on fuel and prevents 45kg CO2.', type: 'Travel' },
    { title: 'Eco-Friendly Thrift Shopping', desc: 'Reduces retail textile waste. Saves average ₹4,000 on apparel.', type: 'Shopping' },
    { title: 'Plant-Based Dinings', desc: 'Prepping home food items reduces delivery packaging and cuts carbon by 15kg.', type: 'Food' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Carbon Footprint Tracker</h2>
        <p className="text-xs text-slate-400">Estimate the environmental impact of your spending habits and check greener alternatives.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Footprint metrics */}
        <div className="glass-panel p-6 bg-white/60 dark:bg-slate-950/20 lg:col-span-1 flex flex-col justify-between min-h-[340px]">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
              <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider block">Estimated CO2 Load</h4>
              <Leaf className="w-4 h-4 text-emerald-500" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display font-extrabold text-4xl text-slate-950 dark:text-white">
                {co2Total.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 font-bold uppercase">KG CO2eq</span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Calculated using standard greenhouse indicators across active Travel, Shopping, and Food logs.
            </p>
          </div>

          <div className="space-y-3 mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 text-xs font-semibold">
            <div className="flex justify-between">
              <span className="text-slate-400">Travel CO2:</span>
              <span>{co2Travel} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Shopping CO2:</span>
              <span>{co2Shopping} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Food CO2:</span>
              <span>{co2Food} kg</span>
            </div>
          </div>
        </div>

        {/* Alternatives list */}
        <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 lg:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Greener Alternatives Recommendations
          </h4>

          <div className="space-y-3.5">
            {greenAlternatives.map((alt, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/10 flex gap-3.5 hover:border-emerald-500/20 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="font-bold text-xs text-slate-900 dark:text-white">{alt.title}</h5>
                    <span className="text-[8px] font-bold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-1.5 py-0.5 rounded text-slate-400 uppercase">
                      {alt.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal">{alt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default CarbonTracker;
