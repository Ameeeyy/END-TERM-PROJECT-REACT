import React from 'react';

const Badge = ({ children, color = 'violet', className = '' }) => {
    const colors = {
      violet: 'bg-violet-50 text-violet-700 border-violet-100',
      emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      amber: 'bg-amber-50 text-amber-700 border-amber-100',
      red: 'bg-rose-50 text-rose-700 border-rose-100',
      blue: 'bg-blue-50 text-blue-700 border-blue-100',
      rose: 'bg-rose-50 text-rose-700 border-rose-100',
      teal: 'bg-teal-50 text-teal-700 border-teal-100',
      slate: 'bg-slate-50 text-slate-700 border-slate-100',
    };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${colors[color] || colors.violet} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
