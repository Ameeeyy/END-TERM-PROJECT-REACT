import React from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, color = 'violet' }) => {
  const colorMap = {
    violet: {
      bg: 'bg-violet-50',
      border: 'border-violet-100',
      icon: 'text-violet-600',
      value: 'text-violet-700',
      glow: 'shadow-violet-500/10',
    },
    emerald: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      icon: 'text-emerald-600',
      value: 'text-emerald-700',
      glow: 'shadow-emerald-500/10',
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-100',
      icon: 'text-amber-600',
      value: 'text-amber-700',
      glow: 'shadow-amber-500/10',
    },
    red: {
      bg: 'bg-rose-50',
      border: 'border-rose-100',
      icon: 'text-rose-600',
      value: 'text-rose-700',
      glow: 'shadow-rose-500/10',
    },
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-100',
      icon: 'text-blue-600',
      value: 'text-blue-700',
      glow: 'shadow-blue-500/10',
    },
  };

  const c = colorMap[color] || colorMap.violet;

  return (
    <div
      className={`relative overflow-hidden glass rounded-3xl p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${c.glow} group animate-fade-in`}
    >
      {/* Decorative Gradient Background */}
      <div className={`absolute -right-8 -top-8 w-24 h-24 bg-${color}-500/5 blur-2xl rounded-full group-hover:bg-${color}-500/10 transition-all duration-500`} />
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className={`p-3 rounded-2xl ${c.bg} border ${c.border} shadow-sm`}>
          <Icon size={22} className={c.icon} />
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-white px-2 py-1 rounded-lg border border-slate-100">
            Snapshot
          </span>
        </div>
      </div>

      <div className="relative z-10">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">{title}</p>
        <h3 className={`text-2xl font-black ${c.value} tracking-tight transition-all duration-300`}>
          {value}
        </h3>
        <p className="text-[11px] text-slate-400 mt-3 flex items-center gap-2 font-bold uppercase tracking-wider">
          <span className={`w-1.5 h-1.5 rounded-full ${c.icon.replace('text', 'bg')}`} />
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
