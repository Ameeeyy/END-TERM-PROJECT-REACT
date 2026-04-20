import React, { useMemo } from 'react';
import { useBudget } from '../hooks/useBudget';
import { useAuth } from '../hooks/useAuth';
import StatCard from '../components/dashboard/StatCard';
import AlertBanner from '../components/dashboard/AlertBanner';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import SpendingChart from '../components/dashboard/SpendingChart';
import QuickAdd from '../components/dashboard/QuickAdd';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Wallet, TrendingDown, Target, Receipt, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const {
    budget,
    totalSpent,
    remainingBudget,
    budgetUsedPercent,
    categoryBreakdown,
    recentTransactions,
    currentMonthExpenses,
    dailyTrend,
    dailyAllowance,
    weeklyAllowance,
    daysRemaining,
    addExpense,
    loading,
  } = useBudget();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading your dashboard..." />;
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12 bg-grid">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {greeting}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">{currentUser?.displayName?.split(' ')[0] || 'Student'}</span> 👋
          </h1>
          <p className="text-sm text-slate-500 font-bold mt-1.5 flex items-center gap-2">
            <Calendar size={14} className="text-violet-600" />
            Overview for {format(new Date(), 'MMMM yyyy')}
          </p>
        </div>
        <div className="flex items-center gap-3">
           <div className="h-10 px-4 glass rounded-xl flex items-center gap-2 text-xs font-black text-slate-500 border border-slate-200/50">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Sync Active
           </div>
        </div>
      </div>

      {/* Budget Alert */}
      {budget && <AlertBanner budgetUsedPercent={budgetUsedPercent} />}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Monthly Budget"
          value={budget ? `₹${budget.amount.toLocaleString('en-IN')}` : 'Not Set'}
          subtitle={budget ? 'Budget target' : 'Set your goal'}
          icon={Target}
          color="violet"
        />
        <StatCard
          title="Total Spent"
          value={`₹${totalSpent.toLocaleString('en-IN')}`}
          subtitle={`${currentMonthExpenses.length} entries`}
          icon={TrendingDown}
          color="red"
        />
        <StatCard
          title="Remaining"
          value={budget ? `₹${remainingBudget.toLocaleString('en-IN')}` : '—'}
          subtitle={budget ? `${100 - budgetUsedPercent}% available` : 'Set budget'}
          icon={Wallet}
          color="emerald"
        />
        <StatCard
          title="Budget Used"
          value={budget ? `${budgetUsedPercent}%` : '—'}
          subtitle={
            budgetUsedPercent >= 100
              ? 'Limit reached'
              : budgetUsedPercent >= 80
              ? 'Approaching limit'
              : 'Safe zone'
          }
          icon={Receipt}
          color={budgetUsedPercent >= 100 ? 'red' : budgetUsedPercent >= 80 ? 'amber' : 'blue'}
        />
      </div>

      {/* Main Charts & Actions Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-3xl p-8 border border-slate-200/50 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
             <TrendingDown size={120} />
          </div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-violet-600/10 rounded-lg">
                <Calendar size={18} className="text-violet-600" />
              </div>
              <h3 className="text-base font-black text-slate-900 tracking-tight">Spending Velocity</h3>
            </div>
            <div className="flex gap-2">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 py-1 glass rounded-md border border-slate-200/50">Cumulative</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrend}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} 
                  axisLine={false} 
                  tickLine={false}
                  minTickGap={30}
                />
                <YAxis 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} 
                  axisLine={false} 
                  tickLine={false}
                  tickFormatter={(val) => `₹${val}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.05)' }}
                  itemStyle={{ color: '#7c3aed', fontSize: '12px', fontWeight: 800 }}
                  labelStyle={{ color: '#64748b', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', marginBottom: '4px' }}
                  formatter={(val) => [`₹${val}`, 'Total Spent']}
                  labelFormatter={(label) => `Day ${label}`}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-8">
          <QuickAdd onAdd={addExpense} />
          
          {/* Safe Spending Card */}
          {budget && (
            <div className="relative overflow-hidden glass rounded-3xl p-8 border border-slate-200/50 group">
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-violet-600/5 blur-2xl rounded-full" />
              <h3 className="text-sm font-black text-slate-900 mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Spending Guidance
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1.5">Daily Allowance</p>
                  <p className="text-3xl font-black text-slate-900 tracking-tighter">₹{dailyAllowance.toLocaleString('en-IN')}</p>
                </div>
                <div className="h-px bg-slate-100" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1.5">Weekly Limit</p>
                  <p className="text-xl font-black text-slate-600 tracking-tight">₹{weeklyAllowance.toLocaleString('en-IN')}</p>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">
                     <span>Pace</span>
                     <span className="text-violet-600">{daysRemaining} days left</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-violet-600 rounded-full" style={{ width: `${(30-daysRemaining)/30*100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Secondary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SpendingChart data={categoryBreakdown} />
        <RecentTransactions transactions={recentTransactions} />
      </div>

      {/* Budget progress bar */}
      {budget && (
        <div className="glass rounded-3xl p-8 border border-slate-200/50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <Target size={18} />
               </div>
               <h3 className="text-base font-black text-slate-900 tracking-tight">Budget Utilization</h3>
            </div>
            <span className="text-sm font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200/50">
              ₹{totalSpent.toLocaleString('en-IN')} <span className="text-slate-300 mx-1">/</span> ₹{budget.amount.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-1 border border-slate-200/50 shadow-inner">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out shadow-lg ${
                budgetUsedPercent >= 100
                  ? 'bg-gradient-to-r from-rose-500 to-red-600 shadow-rose-600/20'
                  : budgetUsedPercent >= 80
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-amber-600/20'
                  : 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 shadow-violet-600/20'
              }`}
              style={{ width: `${Math.min(budgetUsedPercent, 100)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
