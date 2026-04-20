import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  getBudget,
  setBudget as setBudgetService,
  subscribeToExpenses,
  addExpense as addExpenseService,
  updateExpense as updateExpenseService,
  deleteExpense as deleteExpenseService,
} from '../services/firestore';
import { useAuth } from '../hooks/useAuth';
import { startOfMonth, endOfMonth, isWithinInterval, startOfWeek, endOfWeek, format } from 'date-fns';

export const BudgetContext = createContext(null);

export const BudgetProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [budget, setBudgetState] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Subscribe to budget changes
  useEffect(() => {
    if (!currentUser) {
      setBudgetState(null);
      setExpenses([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    let budgetLoaded = false;
    let expensesLoaded = false;

    const checkLoading = () => {
      if (budgetLoaded && expensesLoaded) {
        setLoading(false);
      }
    };

    const unsubBudget = getBudget(currentUser.uid, (data) => {
      setBudgetState(data);
      budgetLoaded = true;
      checkLoading();
    });

    const unsubExpenses = subscribeToExpenses(currentUser.uid, (data) => {
      // Sort in memory by date descending - only if data has changed
      setExpenses(prev => {
        return [...data].sort((a, b) => {
          const da = a.date?.toDate ? a.date.toDate() : new Date(a.date);
          const db2 = b.date?.toDate ? b.date.toDate() : new Date(b.date);
          return db2 - da;
        });
      });
      expensesLoaded = true;
      checkLoading();
    });

    // Safety timeout: don't let it hang for more than 4 seconds
    const timeout = setTimeout(() => {
      if (loading) {
        setLoading(false);
      }
    }, 4000);

    return () => {
      unsubBudget();
      unsubExpenses();
      clearTimeout(timeout);
    };
  }, [currentUser]);

  // ── Derived state with useMemo ────────────────────────────────

  // Combine all month-related stats into one memo to reduce recalculations
  const monthStats = useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    const currentDay = now.getDate();
    
    // 1. Filter current month expenses
    const filtered = expenses.filter((e) => {
      const d = e.date?.toDate ? e.date.toDate() : new Date(e.date);
      return isWithinInterval(d, { start, end });
    });

    // 2. Calculate totals and breakdown
    let total = 0;
    const catMap = {};
    const trendMap = {};
    
    // Initialize trendMap for all days up to today
    for (let i = 1; i <= currentDay; i++) trendMap[i] = 0;

    filtered.forEach((e) => {
      total += (e.amount || 0);
      const cat = e.category || 'Other';
      catMap[cat] = (catMap[cat] || 0) + e.amount;
      
      const d = e.date?.toDate ? e.date.toDate() : new Date(e.date);
      const dayNum = d.getDate();
      if (trendMap[dayNum] !== undefined) {
        trendMap[dayNum] += e.amount;
      }
    });

    const breakdown = Object.entries(catMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    let runningTotal = 0;
    const trendData = Object.entries(trendMap).map(([day, amount]) => {
      runningTotal += amount;
      return {
        day: parseInt(day),
        amount: runningTotal,
        label: format(new Date(now.getFullYear(), now.getMonth(), parseInt(day)), 'MMM d')
      };
    });

    return {
      currentMonthExpenses: filtered,
      totalSpent: total,
      categoryBreakdown: breakdown,
      highestCategory: breakdown[0] || null,
      dailyTrend: trendData
    };
  }, [expenses]);

  const { currentMonthExpenses, totalSpent, categoryBreakdown, highestCategory, dailyTrend } = monthStats;

  const remainingBudget = useMemo(() => {
    if (!budget) return 0;
    return Math.max(budget.amount - totalSpent, 0);
  }, [budget, totalSpent]);

  const budgetUsedPercent = useMemo(() => {
    if (!budget || budget.amount === 0) return 0;
    return Math.round((totalSpent / budget.amount) * 100);
  }, [budget, totalSpent]);

  const { dailyAllowance, weeklyAllowance, daysRemaining } = useMemo(() => {
    const now = new Date();
    const end = endOfMonth(now);
    const diffTime = Math.abs(end - now);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    
    const daily = remainingBudget > 0 ? Math.floor(remainingBudget / diffDays) : 0;
    const weekly = remainingBudget > 0 ? Math.floor(remainingBudget / (diffDays / 7)) : 0;
    
    return {
      dailyAllowance: daily,
      weeklyAllowance: Math.min(weekly, remainingBudget),
      daysRemaining: diffDays
    };
  }, [remainingBudget]);

  const weeklySummary = useMemo(() => {
    const now = new Date();
    const weeks = [];
    for (let i = 3; i >= 0; i--) {
      const targetDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i * 7);
      const weekStart = startOfWeek(targetDate, { weekStartsOn: 1 });
      const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
      
      const total = expenses
        .filter((e) => {
          const d = e.date?.toDate ? e.date.toDate() : new Date(e.date);
          return isWithinInterval(d, { start: weekStart, end: weekEnd });
        })
        .reduce((sum, e) => sum + e.amount, 0);
      
      weeks.push({
        label: format(weekStart, 'MMM d'),
        total,
        start: weekStart,
        end: weekEnd,
      });
    }
    return weeks;
  }, [expenses]);

  const recentTransactions = useMemo(() => {
    return expenses.slice(0, 5);
  }, [expenses]);

  // ── Actions ───────────────────────────────────────────────────

  const setBudget = useCallback(async (amount) => {
    if (!currentUser) return;
    await setBudgetService(currentUser.uid, amount);
  }, [currentUser]);

  const addExpense = useCallback(async (data) => {
    if (!currentUser) return;
    return await addExpenseService(currentUser.uid, data);
  }, [currentUser]);

  const updateExpense = useCallback(async (id, data) => {
    await updateExpenseService(id, data);
  }, []);

  const deleteExpense = useCallback(async (id) => {
    await deleteExpenseService(id);
  }, []);

  const value = {
    budget,
    expenses,
    currentMonthExpenses,
    totalSpent,
    remainingBudget,
    budgetUsedPercent,
    categoryBreakdown,
    highestCategory,
    dailyTrend,
    dailyAllowance,
    weeklyAllowance,
    daysRemaining,
    weeklySummary,
    recentTransactions,
    loading,
    setBudget,
    addExpense,
    updateExpense,
    deleteExpense,
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};
