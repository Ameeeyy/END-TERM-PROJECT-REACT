import React, { useState, useCallback } from 'react';
import { useBudget } from '../hooks/useBudget';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Wallet, Target, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const Budget = () => {
  const { budget, totalSpent, remainingBudget, budgetUsedPercent, setBudget, loading } = useBudget();
  const [amount, setAmount] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      toast.error('Enter a valid budget amount');
      return;
    }
    setSaving(true);
    try {
      await setBudget(Number(amount));
      toast.success('Budget updated! 🎯');
      setAmount('');
    } catch {
      toast.error('Failed to update budget');
    } finally {
      setSaving(false);
    }
  }, [amount, setBudget]);

  if (loading) return <LoadingSpinner size="lg" text="Loading budget..." />;

  return (
    <div className="space-y-8 animate-fade-in pb-12 bg-grid">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Budget Strategy</h1>
          <p className="text-sm text-slate-500 font-bold mt-1.5 flex items-center gap-2">
            <Target size={14} className="text-violet-600" />
            Define your financial targets for {format(new Date(), 'MMMM yyyy')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Set Budget */}
        <div className="glass rounded-3xl p-8 border border-slate-200/50 relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-violet-600/5 blur-2xl rounded-full" />
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-violet-50 flex items-center justify-center border border-violet-100">
              <Target size={24} className="text-violet-600" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 tracking-tight">Configuration</h2>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Monthly Limit</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Budget Allocation (₹)"
              id="budget-amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={budget ? `Active: ₹${budget.amount.toLocaleString('en-IN')}` : 'e.g. 10000'}
              min="0"
              step="100"
              required
            />
            <Button type="submit" disabled={saving} className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-xl shadow-violet-600/15 transition-all duration-300 font-black uppercase tracking-widest text-xs">
              {saving ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Syncing...
                </div>
              ) : budget ? (
                'Recalibrate Budget'
              ) : (
                'Initialize Budget'
              )}
            </Button>
          </form>

          {budget && (
            <div className="mt-8 pt-8 border-t border-slate-100">
               <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Plan</span>
                  <span className="text-sm font-black text-violet-600 tracking-tight">₹{budget.amount.toLocaleString('en-IN')} / mo</span>
               </div>
            </div>
          )}
        </div>

        {/* Budget Overview */}
        <div className="glass rounded-3xl p-8 border border-slate-200/50 relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-24 h-24 bg-emerald-600/5 blur-2xl rounded-full" />
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
              <TrendingUp size={24} className="text-emerald-600" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 tracking-tight">Status Report</h2>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Real-time Analysis</p>
            </div>
          </div>

          {budget ? (
            <div className="space-y-8">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                   <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Target</p>
                   <p className="text-sm font-black text-slate-900 tracking-tight">₹{budget.amount.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                   <p className="text-[9px] font-black text-rose-400 uppercase tracking-widest mb-1">Spent</p>
                   <p className="text-sm font-black text-rose-600 tracking-tight">₹{totalSpent.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                   <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-1">Delta</p>
                   <p className="text-sm font-black text-emerald-600 tracking-tight">₹{remainingBudget.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Resource Utilization</p>
                    <h3 className={`text-2xl font-black tracking-tighter ${budgetUsedPercent >= 100 ? 'text-rose-600' : budgetUsedPercent >= 80 ? 'text-amber-600' : 'text-slate-900'}`}>
                      {budgetUsedPercent}%
                    </h3>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    budgetUsedPercent >= 100 ? 'bg-rose-50 text-rose-600 border-rose-100' :
                    budgetUsedPercent >= 80 ? 'bg-amber-50 text-amber-600 border-amber-100' :
                    'bg-emerald-50 text-emerald-600 border-emerald-100'
                  }`}>
                    {budgetUsedPercent >= 100 ? 'Critical' : budgetUsedPercent >= 80 ? 'Warning' : 'Optimal'}
                  </div>
                </div>
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-1 border border-slate-200/50 shadow-inner">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${
                      budgetUsedPercent >= 100 ? 'bg-gradient-to-r from-rose-500 to-red-600' :
                      budgetUsedPercent >= 80 ? 'bg-gradient-to-r from-amber-500 to-orange-600' :
                      'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600'
                    }`}
                    style={{ width: `${Math.min(budgetUsedPercent, 100)}%` }}
                  />
                </div>
              </div>

              <div className={`p-6 rounded-3xl border text-center transition-all duration-500 ${
                budgetUsedPercent >= 100 ? 'bg-rose-50 text-rose-600 border-rose-100' :
                budgetUsedPercent >= 80 ? 'bg-amber-50 text-amber-600 border-amber-100' :
                'bg-emerald-50 text-emerald-600 border-emerald-100'
              }`}>
                <p className="text-xs font-black uppercase tracking-widest">
                  {budgetUsedPercent >= 100 ? '🚨 Over Allocation Detected' :
                   budgetUsedPercent >= 80 ? '⚠️ High Utilization Warning' :
                   '✅ Operating Within Parameters'}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-slate-100 shadow-sm">
                <Wallet size={32} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">No Budget Active</h3>
              <p className="text-sm text-slate-400 max-w-[200px] mx-auto font-bold leading-relaxed uppercase tracking-tighter">Initialize your monthly spending limit to enable tracking.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Budget;
