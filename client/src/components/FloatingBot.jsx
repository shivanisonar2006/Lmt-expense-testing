// AI Financial Twin - FloatingBot.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { MessageSquareCode, Send, Sparkles, X, BrainCircuit } from 'lucide-react';

const FloatingBot = () => {
  const { handleChatbotQuery } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello! I am your Aether AI Twin. I examine your current transactions, goals, and budget limits to guide your savings. Ask me anything!" }
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend = query) => {
    const cleanText = textToSend.trim();
    if (!cleanText) return;

    // User Message
    const userMsg = { sender: 'user', text: cleanText };
    setMessages(prev => [...prev, userMsg]);
    
    // Simulate thinking state
    setTimeout(() => {
      const responseText = handleChatbotQuery(cleanText);
      setMessages(prev => [...prev, { sender: 'bot', text: responseText }]);
    }, 400);

    setQuery('');
  };

  const quickChips = [
    { text: 'Where did I spend the most?', short: 'Most spend' },
    { text: 'How much did I save?', short: 'Savings' },
    { text: 'Show my food expenses.', short: 'Food spend' },
    { text: 'Predict next month\'s balance.', short: 'Future balance' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white flex items-center justify-center shadow-xl shadow-violet-500/20 hover:scale-105 active:scale-95 transition-all duration-300 group"
          title="Consult AI Financial Twin"
        >
          <BrainCircuit className="w-6 h-6 animate-pulse group-hover:rotate-12 transition-transform duration-300" />
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[500px] glass-panel bg-white/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-violet-600/10 to-cyan-500/10 border-b border-slate-200/40 dark:border-slate-800/40 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">Aether AI Assistant</h4>
                <span className="text-[10px] text-emerald-500 font-semibold leading-tight flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                  Twin Engine Active
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed
                    ${msg.sender === 'user'
                      ? 'bg-violet-600 text-white rounded-br-none font-semibold'
                      : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-bl-none'
                    }
                  `}
                  dangerouslySetInnerHTML={{ __html: msg.text }}
                />
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick query chips */}
          <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-900 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            {quickChips.map(chip => (
              <button
                key={chip.short}
                onClick={() => handleSend(chip.text)}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 hover:border-violet-500/20 text-[10px] font-semibold transition-all duration-300"
              >
                {chip.short}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t border-slate-200/40 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-950/50 flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about spending details..."
              className="flex-1 glass-input py-2 px-3 text-xs"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white flex items-center justify-center shadow-md shadow-violet-500/10 active:scale-95 transition-all duration-300"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default FloatingBot;
