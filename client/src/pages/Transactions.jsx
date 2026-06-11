// AI Financial Twin - Transactions.jsx
import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Search, Download, Trash2, Edit2, SlidersHorizontal, AlertCircle, FileText } from 'lucide-react';

const CATEGORY_COLORS = {
  Salary: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  Food: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  Bills: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  Shopping: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
  Entertainment: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  Travel: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
  Healthcare: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  Education: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
  Other: 'bg-slate-500/10 text-slate-500 border-slate-500/20'
};

const Transactions = () => {
  const { transactions, currency, deleteTransaction, updateTransaction } = useApp();

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Edit Overlay Modal state
  const [editingItem, setEditingItem] = useState(null);
  const [editDesc, setEditDesc] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState('Food');
  const [editDate, setEditDate] = useState('');

  // --- FILTER & SORT LOGIC ---
  const filtered = transactions.filter(t => {
    // Search text query
    if (search && !t.desc.toLowerCase().includes(search.toLowerCase()) && !(t.tag && t.tag.toLowerCase().includes(search.toLowerCase()))) {
      return false;
    }
    // Type Filter
    if (typeFilter !== 'all' && t.type !== typeFilter) {
      return false;
    }
    // Category Filter
    if (catFilter !== 'all' && t.category !== catFilter) {
      return false;
    }
    // Date Start Filter
    if (dateStart && t.date < dateStart) return false;
    // Date End Filter
    if (dateEnd && t.date > dateEnd) return false;

    return true;
  });

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === 'date-desc') return b.date.localeCompare(a.date);
    if (sortBy === 'date-asc') return a.date.localeCompare(b.date);
    if (sortBy === 'amount-desc') return b.amount - a.amount;
    if (sortBy === 'amount-asc') return a.amount - a.amount;
    return 0;
  });

  // Pagination math
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // --- EDIT & DELETE HANDLERS ---
  const handleEditOpen = (t) => {
    setEditingItem(t);
    setEditDesc(t.desc);
    setEditAmount(t.amount);
    setEditCategory(t.category);
    setEditDate(t.date);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editDesc || !editAmount || parseFloat(editAmount) <= 0) return;

    updateTransaction(editingItem.id, {
      desc: editDesc,
      amount: parseFloat(editAmount),
      category: editCategory,
      date: editDate
    });

    setEditingItem(null);
  };

  // CSV Exporter
  const handleExportCSV = () => {
    if (filtered.length === 0) return;

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Date,Description,Category,Type,Amount,PaymentMethod,Mood,Tag\r\n';

    filtered.forEach(t => {
      const descEscaped = t.desc.replace(/"/g, '""');
      const tagEscaped = (t.tag || '').replace(/"/g, '""');
      csvContent += `"${t.date}","${descEscaped}","${t.category}","${t.type}",${t.amount},"${t.paymentMethod}","${t.mood}","${tagEscaped}"\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Aether_Ledger_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Exporter (Triggers browser printing setup for ledger)
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header and export options */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">Transaction Logs</h2>
          <p className="text-xs text-slate-400">Search, filter, and audit your raw inflows/outflows.</p>
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 sm:flex-none py-2 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all flex items-center justify-center gap-1.5"
            title="CSV Ledger Download"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="flex-1 sm:flex-none py-2 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all flex items-center justify-center gap-1.5"
            title="PDF Printable Setup"
          >
            <FileText className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      <div className="glass-panel p-5 bg-white/60 dark:bg-slate-950/20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Search bar */}
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search description/tag..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="glass-input pl-9"
            />
          </div>

          {/* Type dropdown */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
              className="glass-input font-semibold"
            >
              <option value="all">All Types</option>
              <option value="income">Inflow</option>
              <option value="expense">Outflow</option>
            </select>
          </div>

          {/* Category dropdown */}
          <div>
            <select
              value={catFilter}
              onChange={(e) => { setCatFilter(e.target.value); setCurrentPage(1); }}
              className="glass-input font-semibold"
            >
              <option value="all">All Categories</option>
              <option value="Salary">Salary</option>
              <option value="Food">Food</option>
              <option value="Bills">Bills</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Travel">Travel</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
            </select>
          </div>

          {/* Date Pickers */}
          <div className="flex gap-2 lg:col-span-2">
            <input
              type="date"
              value={dateStart}
              onChange={(e) => { setDateStart(e.target.value); setCurrentPage(1); }}
              className="glass-input text-xs"
              placeholder="Start Date"
            />
            <input
              type="date"
              value={dateEnd}
              onChange={(e) => { setDateEnd(e.target.value); setCurrentPage(1); }}
              className="glass-input text-xs"
              placeholder="End Date"
            />
          </div>
        </div>

        {/* Sort option */}
        <div className="flex justify-between items-center mt-4 border-t border-slate-100 dark:border-slate-800/60 pt-3 text-xs">
          <span className="text-slate-400 font-bold flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Showing {filtered.length} matches
          </span>
          
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none font-bold text-violet-500 outline-none cursor-pointer"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">High Value</option>
              <option value="amount-asc">Low Value</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Ledger Table */}
      <div className="glass-panel overflow-hidden border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-950/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                <th className="p-4">Date</th>
                <th className="p-4">Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Mood</th>
                <th className="p-4 text-right">Amount</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800/40 text-xs">
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <AlertCircle className="w-8 h-8 opacity-40 animate-pulse" />
                      <span>No matching transaction records found.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                currentItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-100/30 dark:hover:bg-slate-900/10 transition-colors">
                    <td className="p-4 text-slate-400 whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900 dark:text-white leading-tight">{item.desc}</div>
                      {item.tag && (
                        <span className="inline-block mt-1 text-[9px] bg-slate-200/50 dark:bg-slate-800/40 border border-slate-350 dark:border-slate-700/40 px-1.5 py-0.5 rounded text-slate-400">
                          #{item.tag}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.Other}`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">{item.paymentMethod || 'Credit Card'}</td>
                    <td className="p-4 text-slate-400">{item.mood || 'Happy'}</td>
                    <td className={`p-4 text-right font-display font-extrabold text-sm ${item.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {item.type === 'income' ? '+' : '-'} {currency}{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleEditOpen(item)}
                          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
                          title="Edit Log"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteTransaction(item.id)}
                          className="p-2 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all"
                          title="Delete Log"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 text-xs">
            <span className="text-slate-400">
              Page {currentPage} of {totalPages}
            </span>
            
            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 disabled:opacity-40 text-[10px] font-bold"
              >
                Previous
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 disabled:opacity-40 text-[10px] font-bold"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Log Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md glass-panel bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 shadow-2xl rounded-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-6">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Edit Ledger Item</h3>
              <button
                onClick={() => setEditingItem(null)}
                className="text-xs font-bold text-slate-400 hover:text-slate-950 dark:hover:text-white"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Title / Desc</label>
                <input
                  type="text"
                  required
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Amount</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    className="glass-input font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="glass-input py-3"
                  >
                    <option value="Salary">Salary</option>
                    <option value="Food">Food</option>
                    <option value="Bills">Bills</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Travel">Travel</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase">Date</label>
                <input
                  type="date"
                  required
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="glass-input"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="glow-btn px-6 py-2.5 text-xs"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Transactions;
