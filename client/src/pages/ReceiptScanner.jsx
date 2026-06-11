// AI Financial Twin - ReceiptScanner.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { UploadCloud, FileText, CheckCircle, Sparkles, Loader2 } from 'lucide-react';

const ReceiptScanner = () => {
  const { addTransaction } = useApp();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [parsedData, setParsedData] = useState(null);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setLoading(true);
    setParsedData(null);

    // Simulate AI visual model processing latency
    setTimeout(() => {
      setLoading(false);
      setParsedData({
        storeName: 'Reliance Smart Bazar',
        date: new Date().toISOString().split('T')[0],
        items: [
          { name: 'Organic Almonds 500g', price: 650 },
          { name: 'Tropicana Orange Juice 1L', price: 120 },
          { name: 'Whole Wheat Bread', price: 50 },
          { name: 'Fresh Strawberries 250g', price: 180 }
        ],
        gst: 45.00,
        tax: 12.50,
        amount: 1000.00,
        category: 'Food'
      });
    }, 2000);
  };

  const handleAutoLog = () => {
    if (!parsedData) return;

    addTransaction({
      desc: `Receipt: ${parsedData.storeName}`,
      amount: parsedData.amount,
      type: 'expense',
      category: parsedData.category,
      date: parsedData.date,
      tag: 'ai-scanner',
      mood: 'Happy',
      paymentMethod: 'Credit Card'
    });

    setFile(null);
    setParsedData(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Title */}
      <div className="border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">AI OCR Receipt Scanner</h2>
        <p className="text-xs text-slate-400">Upload transaction vouchers to let our vision models extract amounts and categories automatically.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Drop zone panel */}
        <div className="glass-panel p-8 bg-white/60 dark:bg-slate-950/20 flex flex-col items-center justify-center min-h-[340px] text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
          <UploadCloud className="w-12 h-12 text-slate-400 mb-4 opacity-70" />
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-2">Drop receipt here</h4>
          <p className="text-xs text-slate-400 max-w-xs mb-6">Supports JPEG, PNG, or PDF formats up to 4MB.</p>
          
          <input
            type="file"
            id="receipt-file"
            accept="image/*,application/pdf"
            onChange={handleFileUpload}
            className="hidden"
          />
          <label
            htmlFor="receipt-file"
            className="glow-btn text-xs py-2 px-6 cursor-pointer"
          >
            Choose File
          </label>
        </div>

        {/* Dynamic scan reports / loading states */}
        <div className="glass-panel p-6 bg-white/40 dark:bg-slate-950/20 min-h-[340px] flex flex-col justify-between">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 mb-4">
              AI OCR Analysis Report
            </h4>

            {loading && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400 text-xs">
                <Loader2 className="w-8 h-8 text-violet-500 animate-spin mb-3" />
                <span className="font-bold">Parsing text structures...</span>
              </div>
            )}

            {!loading && !parsedData && (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400 text-xs text-center">
                <FileText className="w-8 h-8 opacity-40 mb-2" />
                <span>Upload a document to launch parsing logs.</span>
              </div>
            )}

            {!loading && parsedData && (
              <div className="space-y-4 text-xs leading-normal">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Vendor Name</span>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">{parsedData.storeName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Category Tag</span>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">{parsedData.category}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Parsed Items List</span>
                  <div className="space-y-1 bg-slate-100/50 dark:bg-slate-900/40 p-2.5 rounded-xl border border-slate-200/50 dark:border-slate-800">
                    {parsedData.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-[11px]">
                        <span>{it.name}</span>
                        <span className="font-bold">₹{it.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-slate-150 dark:border-slate-800/60 pt-3">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">GST Incurred</span>
                    <p className="font-bold mt-0.5">₹{parsedData.gst}</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Other Taxes</span>
                    <p className="font-bold mt-0.5">₹{parsedData.tax}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Total Amount</span>
                    <p className="font-display font-extrabold text-sm text-violet-500 mt-0.5">₹{parsedData.amount}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {!loading && parsedData && (
            <button
              onClick={handleAutoLog}
              className="w-full glow-btn text-xs flex items-center justify-center gap-1.5 mt-6"
            >
              <CheckCircle className="w-4 h-4" /> Add Auto Parsed Expense Entry
            </button>
          )}
        </div>

      </div>

    </div>
  );
};

export default ReceiptScanner;
