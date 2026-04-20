import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';

const COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#ec4899', '#64748b'];

const SpendingChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass rounded-3xl p-8 border border-slate-200/50 h-full flex flex-col">
        <h3 className="text-base font-black text-slate-900 mb-8 tracking-tight">Category Breakdown</h3>
        <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 shadow-sm">
            <PieChartIcon size={24} className="text-slate-300" />
          </div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-relaxed">No data detected.</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-2xl shadow-slate-200/50">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{payload[0].name}</p>
          <p className="text-sm text-violet-700 font-black tracking-tight">
            ₹{payload[0].value.toLocaleString('en-IN')}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass rounded-3xl p-8 border border-slate-200/50">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-indigo-50 rounded-lg">
           <PieChartIcon size={18} className="text-indigo-600" />
        </div>
        <h3 className="text-base font-black text-slate-900 tracking-tight">Sector Analysis</h3>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-8">
        <div className="w-44 h-44 shrink-0 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="text-center">
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Total</p>
                <p className="text-xs font-black text-slate-900">₹{data.reduce((acc, curr) => acc + curr.value, 0).toLocaleString('en-IN')}</p>
             </div>
          </div>
        </div>

        <div className="space-y-3 flex-1 w-full">
          {data.slice(0, 5).map((item, index) => (
            <div key={item.name} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-2 h-2 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider truncate group-hover:text-slate-900 transition-colors">{item.name}</span>
              </div>
              <span className="text-xs text-slate-900 font-black tracking-tight shrink-0">
                ₹{item.value.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpendingChart;
