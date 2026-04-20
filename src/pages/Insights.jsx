import React from 'react';
import { useBudget } from '../hooks/useBudget';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Badge from '../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';
import { TrendingUp, Award, Calendar, PieChart, Activity } from 'lucide-react';
import { format } from 'date-fns';

const categoryColors = {
  Food: 'amber', Transport: 'blue', Entertainment: 'rose',
  Education: 'violet', Health: 'emerald', Utilities: 'teal', Other: 'slate',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-xs text-slate-400">{label}</p>
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Total Spent</span>
          <span className="text-sm text-violet-400 font-semibold">₹{payload[0].value.toLocaleString('en-IN')}</span>
        </div>
      </div>
    );
  }
  return null;
};

const Insights = () => {
  const { categoryBreakdown, highestCategory, weeklySummary, totalSpent, currentMonthExpenses, dailyTrend, loading } = useBudget();

  if (loading) return <LoadingSpinner size="lg" text="Crunching numbers..." />;

  const avgPerDay = currentMonthExpenses.length > 0
    ? Math.round(totalSpent / new Date().getDate())
    : 0;

  return (
    <div className="space-y-8 animate-fade-in pb-12 bg-grid">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financial Intelligence</h1>
          <p className="text-sm text-slate-500 font-bold mt-1.5 flex items-center gap-2">
            <PieChart size={14} className="text-indigo-600" />
            Deep dive into your spending habits for {format(new Date(), 'MMMM yyyy')}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass rounded-3xl p-6 border border-slate-200/50 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-amber-500/10 blur-xl rounded-full" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center border border-amber-100">
              <Award size={20} className="text-amber-600" />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Top Category</p>
          </div>
          {highestCategory ? (
            <div>
              <p className="text-xl font-black text-slate-900 tracking-tight">{highestCategory.name}</p>
              <p className="text-sm text-amber-600 font-bold">₹{highestCategory.value.toLocaleString('en-IN')}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-400 font-bold italic uppercase tracking-tighter">No data available</p>
          )}
        </div>

        <div className="glass rounded-3xl p-6 border border-slate-200/50 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-violet-500/10 blur-xl rounded-full" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center border border-violet-100">
              <TrendingUp size={20} className="text-violet-600" />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Daily Average</p>
          </div>
          <p className="text-xl font-black text-slate-900 tracking-tight">₹{avgPerDay.toLocaleString('en-IN')}</p>
          <p className="text-xs text-slate-400 font-black uppercase tracking-widest mt-1">Estimated burn rate</p>
        </div>

        <div className="glass rounded-3xl p-6 border border-slate-200/50 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/10 blur-xl rounded-full" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
              <Activity size={20} className="text-emerald-600" />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Category Spread</p>
          </div>
          <p className="text-xl font-black text-slate-900 tracking-tight">{categoryBreakdown.length}</p>
          <p className="text-xs text-slate-400 font-black uppercase tracking-widest mt-1">Active categories</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Spend Trend */}
        <div className="glass rounded-3xl p-8 border border-slate-200/50">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-violet-50 rounded-lg">
              <Activity size={18} className="text-violet-600" />
            </div>
            <h2 className="text-base font-black text-slate-900 tracking-tight">Spending Velocity</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrend}>
                <defs>
                  <linearGradient id="velocityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="amount" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#velocityGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Comparison */}
        <div className="glass rounded-3xl p-8 border border-slate-200/50">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <Calendar size={18} className="text-indigo-600" />
            </div>
            <h2 className="text-base font-black text-slate-900 tracking-tight">Weekly Performance</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySummary}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Breakdown Table */}
      <div className="glass rounded-3xl p-8 border border-slate-200/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.01]">
           <PieChart size={200} />
        </div>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-indigo-50 rounded-lg">
             <PieChart size={18} className="text-indigo-600" />
          </div>
          <h2 className="text-base font-black text-slate-900 tracking-tight">Sector Breakdown</h2>
        </div>
        {categoryBreakdown.length === 0 ? (
          <div className="text-center py-16 text-slate-400 font-black uppercase tracking-widest text-xs italic">No financial data detected.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {categoryBreakdown.map((cat) => {
              const pct = totalSpent > 0 ? Math.round((cat.value / totalSpent) * 100) : 0;
              return (
                <div key={cat.name} className="group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge color={categoryColors[cat.name] || 'slate'}>
                        {cat.name}
                      </Badge>
                      <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{pct}% stake</span>
                    </div>
                    <span className="text-sm text-slate-900 font-black tracking-tight group-hover:text-violet-600 transition-colors">₹{cat.value.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/50 shadow-inner">
                    <div
                      className="h-full bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full transition-all duration-1000 ease-out group-hover:from-violet-500 group-hover:to-indigo-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Insights;
