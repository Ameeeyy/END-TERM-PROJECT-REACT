import React from 'react';
import { format } from 'date-fns';
import { Edit3, Trash2 } from 'lucide-react';
import Badge from '../ui/Badge';

const categoryColors = {
  Food: 'amber',
  Transport: 'blue',
  Entertainment: 'rose',
  Education: 'violet',
  Health: 'emerald',
  Utilities: 'teal',
  Other: 'slate',
};

const categoryEmojis = {
  Food: '🍕',
  Transport: '🚌',
  Entertainment: '🎮',
  Education: '📚',
  Health: '💊',
  Utilities: '💡',
  Other: '📦',
};

const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const date = expense.date?.toDate
    ? expense.date.toDate()
    : new Date(expense.date);

  return (
    <div className="group glass-hover glass rounded-3xl p-5 flex items-center justify-between border border-slate-200/50 relative overflow-hidden transition-all duration-300">
      <div className="flex items-center gap-6 min-w-0 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl shrink-0 border border-slate-100 shadow-sm group-hover:scale-110 transition-transform duration-500">
          {categoryEmojis[expense.category] || '📦'}
        </div>
        <div className="min-w-0">
          <p className="text-base font-black text-slate-900 truncate tracking-tight mb-1.5 group-hover:text-violet-700 transition-colors">
            {expense.description || 'Untitled Transaction'}
          </p>
          <div className="flex items-center gap-3">
            <Badge color={categoryColors[expense.category] || 'slate'}>
               {expense.category}
            </Badge>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {format(date, 'MMMM d, yyyy')}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 shrink-0 ml-4 relative z-10">
        <div className="text-right">
          <p className="text-lg font-black text-rose-600 tracking-tight">
            -₹{expense.amount.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="flex items-center gap-2 lg:opacity-0 group-hover:opacity-100 transition-all duration-500 lg:translate-x-4 group-hover:translate-x-0">
          <button
            onClick={() => onEdit(expense)}
            className="p-3 rounded-xl text-slate-400 hover:text-violet-600 hover:bg-violet-50 transition-all cursor-pointer border border-transparent hover:border-violet-100 shadow-sm hover:shadow-violet-500/5"
            title="Refine Entry"
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => onDelete(expense)}
            className="p-3 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer border border-transparent hover:border-rose-100 shadow-sm hover:shadow-rose-500/5"
            title="Purge Entry"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCard;
