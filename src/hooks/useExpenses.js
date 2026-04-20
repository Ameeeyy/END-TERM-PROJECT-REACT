import { useMemo } from 'react';
import { useBudget } from './useBudget';

export const useExpenses = (filters = {}) => {
  const { currentMonthExpenses, expenses } = useBudget();

  const filteredExpenses = useMemo(() => {
    let result = filters.allTime ? expenses : currentMonthExpenses;

    if (filters.category && filters.category !== 'All') {
      result = result.filter((e) => e.category === filters.category);
    }

    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (e) =>
          e.description?.toLowerCase().includes(s) ||
          e.category?.toLowerCase().includes(s)
      );
    }

    if (filters.sortBy === 'amount-asc') {
      result = [...result].sort((a, b) => a.amount - b.amount);
    } else if (filters.sortBy === 'amount-desc') {
      result = [...result].sort((a, b) => b.amount - a.amount);
    } else if (filters.sortBy === 'date-asc') {
      result = [...result].sort((a, b) => {
        const da = a.date?.toDate ? a.date.toDate() : new Date(a.date);
        const db2 = b.date?.toDate ? b.date.toDate() : new Date(b.date);
        return da - db2;
      });
    }
    // default: date-desc (already sorted from Firestore)

    return result;
  }, [expenses, currentMonthExpenses, filters.category, filters.search, filters.sortBy, filters.allTime]);

  const total = useMemo(() => {
    return filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);

  return { filteredExpenses, total };
};
