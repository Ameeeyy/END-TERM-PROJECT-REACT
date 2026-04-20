import React from 'react';
import { AlertTriangle, AlertOctagon, CheckCircle } from 'lucide-react';

const AlertBanner = ({ budgetUsedPercent }) => {
  if (budgetUsedPercent < 80) return null;

  const isOver100 = budgetUsedPercent >= 100;
  const isOver80 = budgetUsedPercent >= 80;

  return (
    <div
      className={`flex items-center gap-4 p-5 rounded-3xl border shadow-sm animate-fade-in ${
        isOver100
          ? 'bg-rose-50 border-rose-100 text-rose-700'
          : 'bg-amber-50 border-amber-100 text-amber-700'
      }`}
    >
      <div className={`p-2.5 rounded-2xl ${isOver100 ? 'bg-rose-100' : 'bg-amber-100'}`}>
        {isOver100 ? (
          <AlertOctagon size={24} className="shrink-0" />
        ) : (
          <AlertTriangle size={24} className="shrink-0" />
        )}
      </div>
      <div>
        <p className="font-black text-sm uppercase tracking-widest">
          {isOver100
            ? 'Critical: Budget Breached'
            : 'Caution: High Utilization'}
        </p>
        <p className="text-[11px] font-bold opacity-80 mt-1 leading-relaxed">
          {isOver100
            ? `Resource consumption at ${budgetUsedPercent}%. Immediate fiscal discipline required! 🍜`
            : `Current usage at ${budgetUsedPercent}%. Recommend optimizing daily allocations. ☕`}
        </p>
      </div>
    </div>
  );
};

export default AlertBanner;
