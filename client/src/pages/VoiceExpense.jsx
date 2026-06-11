// AI Financial Twin - VoiceExpense.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Mic, MicOff, Play, Sparkles, Loader2, CheckCircle } from 'lucide-react';

const VoiceExpense = () => {
  const { addTransaction, currency } = useApp();
  
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [parsedTx, setParsedTx] = useState(null);

  const simulateSpeech = (phrase) => {
    setTranscript(phrase);
    setLoading(true);
    setParsedTx(null);

    // Simulate NLP parser latency
    setTimeout(() => {
      setLoading(false);
      
      // Basic Local NLP Parser using Regex
      let amount = 0;
      let category = 'Other';
      let type = 'expense';
      let desc = 'Voice Entry';
      
      const numMatch = phrase.match(/\d+/);
      if (numMatch) {
        amount = parseFloat(numMatch[0]);
      }

      if (phrase.toLowerCase().includes('dinner') || phrase.toLowerCase().includes('lunch') || phrase.toLowerCase().includes('food')) {
        category = 'Food';
        desc = 'Dinner / Eating Out';
      } else if (phrase.toLowerCase().includes('freelance') || phrase.toLowerCase().includes('salary') || phrase.toLowerCase().includes('earned')) {
        category = 'Salary';
        type = 'income';
        desc = 'Freelance Inflow';
      } else if (phrase.toLowerCase().includes('cab') || phrase.toLowerCase().includes('uber') || phrase.toLowerCase().includes('travel') || phrase.toLowerCase().includes('bus')) {
        category = 'Travel';
        desc = 'Transit Trip';
      } else if (phrase.toLowerCase().includes('netflix') || phrase.toLowerCase().includes('movie')) {
        category = 'Entertainment';
        desc = 'Entertainment Stream';
      }

      setParsedTx({
        desc,
        amount,
        type,
        category,
        date: new Date().toISOString().split('T')[0]
      });
    }, 1500);
  };

  const handleRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      simulateSpeech("I spent 450 rupees on dinner yesterday.");
    } else {
      setIsRecording(true);
      setTranscript('Listening...');
      setParsedTx(null);
    }
  };

  const handleConfirmLog = () => {
    if (!parsedTx) return;
    addTransaction(parsedTx);
    setTranscript('');
    setParsedTx(null);
  };

  const examples = [
    "I spent 350 rupees on dinner yesterday.",
    "I earned 15000 rupees from freelance today.",
    "I paid 2400 for electricity bills.",
    "Uber ride costed me 450 rupees."
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">AI Voice Assistant Log</h2>
        <p className="text-xs text-slate-400">Speak naturally or run preset phrases to parse transaction parameters using NLP algorithms.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Voice recording console */}
        <div className="glass-panel p-6 bg-white/60 dark:bg-slate-950/20 flex flex-col items-center justify-center min-h-[340px] text-center">
          
          {/* Animated waveform when recording */}
          <div className="relative w-24 h-24 flex items-center justify-center mb-6">
            {isRecording && (
              <>
                <span className="absolute w-24 h-24 bg-violet-600/10 rounded-full animate-ping" />
                <span className="absolute w-18 h-18 bg-violet-600/20 rounded-full animate-pulse" />
              </>
            )}
            <button
              onClick={handleRecordToggle}
              className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-10
                ${isRecording
                  ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/20'
                  : 'bg-gradient-to-tr from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 shadow-violet-500/20 hover:scale-105'
                }
              `}
            >
              {isRecording ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
            </button>
          </div>

          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-2">
            {isRecording ? 'Listening to voice stream...' : 'Click mic to record speech'}
          </h4>
          
          <p className="text-xs text-slate-400 max-w-xs mb-8">
            Or test using the preset text phrases below:
          </p>

          {/* Preset buttons */}
          <div className="w-full space-y-2 max-w-sm">
            {examples.map(ex => (
              <button
                key={ex}
                onClick={() => simulateSpeech(ex)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 hover:bg-slate-100 dark:hover:bg-slate-800 text-left text-[10px] font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white flex justify-between items-center group transition-all duration-300"
              >
                <span>"{ex}"</span>
                <Play className="w-3.5 h-3.5 text-violet-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic parse report card */}
        <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 min-h-[340px] flex flex-col justify-between">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
              AI NLP Phrase Audit
            </h4>

            {transcript && (
              <div className="p-3 bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800 rounded-xl mb-4 text-xs font-semibold">
                "{transcript}"
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400 text-xs">
                <Loader2 className="w-8 h-8 text-violet-500 animate-spin mb-2" />
                <span>Running NLP entities extractor...</span>
              </div>
            )}

            {!loading && !parsedTx && (
              <div className="text-center py-16 text-slate-400 text-xs">
                <Sparkles className="w-8 h-8 opacity-30 mx-auto mb-2 animate-bounce" />
                <span>Trigger record or select a preset statement above.</span>
              </div>
            )}

            {!loading && parsedTx && (
              <div className="space-y-4 text-xs leading-normal animate-in zoom-in-95 duration-200">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Extracted Category</span>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">{parsedTx.category}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Transaction Type</span>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5 uppercase">{parsedTx.type}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Description</span>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">{parsedTx.desc}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Target Amount</span>
                    <p className="font-display font-extrabold text-sm text-violet-500 mt-0.5">{currency}{parsedTx.amount}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {!loading && parsedTx && (
            <button
              onClick={handleConfirmLog}
              className="w-full glow-btn text-xs flex items-center justify-center gap-1.5 mt-6"
            >
              <CheckCircle className="w-4 h-4" /> Save Auto-Detected Entry
            </button>
          )}
        </div>

      </div>

    </div>
  );
};

export default VoiceExpense;
