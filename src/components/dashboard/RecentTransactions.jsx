import React from 'react';
import { format } from 'date-fns';
import Badge from '../ui/Badge';
import { ArrowUpRight, ReceiptText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categoryColors = {
  Food: 'amber',
  Transport: 'blue',
  Entertainment: 'rose',
  Education: 'violet',
  Health: 'emerald',
  Utilities: 'teal',
  Other: 'slate',
};

const RecentTransactions = ({ transactions }) => {
  const navigate = useNavigate();

  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass rounded-3xl p-8 border border-slate-200/50 h-full flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
           <ReceiptText size={120} />
        </div>
        <h3 className="text-base font-black text-slate-900 mb-8 tracking-tight">Recent Activity</h3>
        <div className="flex-1 flex flex-col items-center justify-center py-12 text-center relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 shadow-sm">
            <ReceiptText size={24} className="text-slate-300" />
          </div>
          <p className="text-slate-900 text-sm font-black uppercase tracking-widest">No Records Found</p>
          <p className="text-slate-400 text-xs mt-2 max-w-[180px] font-bold leading-relaxed uppercase tracking-tighter">Your financial history will appear here once you log an entry.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-8 border border-slate-200/50">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
           <div className="p-2 bg-slate-100 rounded-lg text-slate-900">
              <ReceiptText size={18} />
           </div>
           <h3 className="text-base font-black text-slate-900 tracking-tight">Recent Activity</h3>
        </div>
        <button
          onClick={() => navigate('/expenses')}
          className="text-[10px] font-black uppercase tracking-widest text-violet-600 hover:text-violet-700 flex items-center gap-1.5 transition-all bg-violet-50 px-3 py-1.5 rounded-full border border-violet-100"
        >
          View Ledger <ArrowUpRight size={10} />
        </button>
      </div>

      <div className="space-y-4">
        {transactions.map((t) => {
          const date = t.date?.toDate ? t.date.toDate() : new Date(t.date);
          return (
            <div
              key={t.id}
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-slate-100/50 hover:bg-white hover:border-violet-100 hover:shadow-lg hover:shadow-violet-500/5 transition-all group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className={`w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center shadow-sm shrink-0 group-hover:border-violet-200 transition-colors`}>
                  <div className={`w-2 h-2 rounded-full bg-${categoryColors[t.category] || 'slate'}-500 shadow-[0_0_8px_rgba(0,0,0,0.1)]`} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-slate-900 truncate font-black tracking-tight group-hover:text-violet-700 transition-colors">
                    {t.description || 'Untitled Transaction'}
                  </p>
                  <div className="flex items-center gap-2.5 mt-1">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">
                      {t.category}
                    </span>
                    <span className="text-[10px] text-slate-300 font-bold uppercase tracking-tighter">
                      • {format(date, 'MMM d, h:mm a')}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm font-black text-rose-600 shrink-0 ml-3 tracking-tight">
                -₹{t.amount.toLocaleString('en-IN')}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentTransactions;
