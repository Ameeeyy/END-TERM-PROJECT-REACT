import React, { useState, useCallback } from 'react';
import { useBudget } from '../hooks/useBudget';
import { useExpenses } from '../hooks/useExpenses';
import ExpenseCard from '../components/expenses/ExpenseCard';
import ExpenseModal from '../components/expenses/ExpenseModal';
import DeleteConfirmDialog from '../components/expenses/DeleteConfirmDialog';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Plus, Search, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const CATEGORIES = ['All', 'Food', 'Transport', 'Entertainment', 'Education', 'Health', 'Utilities', 'Other'];
const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Newest first' },
  { value: 'date-asc', label: 'Oldest first' },
  { value: 'amount-desc', label: 'Highest amount' },
  { value: 'amount-asc', label: 'Lowest amount' },
];

const Expenses = () => {
  const { addExpense, updateExpense, deleteExpense, loading } = useBudget();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');

  const { filteredExpenses, total } = useExpenses({ search, category, sortBy });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingExpense, setDeletingExpense] = useState(null);

  const handleAdd = useCallback(() => {
    setEditingExpense(null);
    setModalOpen(true);
  }, []);

  const handleEdit = useCallback((expense) => {
    setEditingExpense(expense);
    setModalOpen(true);
  }, []);

  const handleSubmit = useCallback(async (data) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, data);
        toast.success('Expense updated! ✏️');
      } else {
        await addExpense(data);
        toast.success('Expense added! 💸');
      }
    } catch (err) {
      toast.error('Something went wrong');
    }
  }, [editingExpense, addExpense, updateExpense]);

  const handleDeleteClick = useCallback((expense) => {
    setDeletingExpense(expense);
    setDeleteDialogOpen(true);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    try {
      await deleteExpense(deletingExpense.id);
      toast.success('Expense deleted! 🗑️');
      setDeleteDialogOpen(false);
      setDeletingExpense(null);
    } catch (err) {
      toast.error('Failed to delete');
    }
  }, [deletingExpense, deleteExpense]);

  const exportToCSV = useCallback(() => {
    if (filteredExpenses.length === 0) {
      toast.error('No expenses to export');
      return;
    }

    const headers = ['Date', 'Description', 'Category', 'Amount (₹)'];
    const rows = filteredExpenses.map(e => [
      format(e.date?.toDate ? e.date.toDate() : new Date(e.date), 'yyyy-MM-dd'),
      `"${e.description.replace(/"/g, '""')}"`,
      e.category,
      e.amount
    ]);

    const csvContent = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `expenses_${format(new Date(), 'yyyy_MM_dd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Report downloaded! 📊');
  }, [filteredExpenses]);

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading expenses..." />;
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12 bg-grid">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financial History</h1>
          <p className="text-sm text-slate-500 font-bold mt-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-600" />
            {filteredExpenses.length} entries — Totaling <span className="text-violet-700 font-black">₹{total.toLocaleString('en-IN')}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={exportToCSV} className="hidden sm:flex glass hover:bg-slate-50 border-slate-200/50 text-slate-600 font-bold uppercase tracking-widest text-[10px]">
            <Download size={14} className="mr-2" />
            Export Ledger
          </Button>
          <Button onClick={handleAdd} className="bg-gradient-to-r from-violet-600 to-indigo-600 shadow-xl shadow-violet-600/15 py-3 rounded-xl px-6 font-black uppercase tracking-widest text-[11px]">
            <Plus size={16} className="mr-2" />
            Add Entry
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass rounded-3xl p-6 border border-slate-200/50 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-20" />
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-[2]">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by description or category..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-violet-600/5 transition-all"
            />
          </div>
          <div className="flex flex-1 gap-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex-1 px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-violet-600/5 cursor-pointer appearance-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-violet-600/5 cursor-pointer appearance-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Expense List */}
      {filteredExpenses.length === 0 ? (
        <div className="glass rounded-[2rem] py-32 text-center border border-slate-200/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.02]">
             <Plus size={200} />
          </div>
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-slate-100 shadow-sm relative z-10">
            <Plus size={32} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight relative z-10">No records discovered</h3>
          <p className="text-sm text-slate-400 max-w-xs mx-auto font-bold leading-relaxed uppercase tracking-tighter relative z-10">
            {search || category !== 'All'
              ? "We couldn't find any entries matching your current filters."
              : "Your financial history is empty. Start by logging your first transaction."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredExpenses.map((expense, idx) => (
            <div key={expense.id} className="animate-slide-up" style={{ animationDelay: `${idx * 40}ms` }}>
              <ExpenseCard
                expense={expense}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
              />
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <ExpenseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        expense={editingExpense}
        onSubmit={handleSubmit}
      />
      <DeleteConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        expenseName={deletingExpense?.description}
      />
    </div>
  );
};

export default Expenses;
