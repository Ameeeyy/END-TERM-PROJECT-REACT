import React, { useState, useCallback } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Education', 'Health', 'Utilities', 'Other'];

const ExpenseForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [formData, setFormData] = useState({
    description: initialData?.description || '',
    amount: initialData?.amount || '',
    category: initialData?.category || 'Food',
    date: initialData?.date
      ? (initialData.date?.toDate
          ? initialData.date.toDate().toISOString().split('T')[0]
          : new Date(initialData.date).toISOString().split('T')[0])
      : new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = useCallback((field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }, []);

  const validate = useCallback(() => {
    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount || Number(formData.amount) <= 0) newErrors.amount = 'Enter a valid amount';
    if (!formData.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        amount: Number(formData.amount),
      });
    } finally {
      setSubmitting(false);
    }
  }, [formData, validate, onSubmit]);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Description"
        id="expense-description"
        value={formData.description}
        onChange={handleChange('description')}
        placeholder="What did you spend on?"
        error={errors.description}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          label="Amount (₹)"
          id="expense-amount"
          type="number"
          value={formData.amount}
          onChange={handleChange('amount')}
          placeholder="0.00"
          error={errors.amount}
          min="0"
          step="0.01"
          required
        />

        <div className="space-y-2">
          <label htmlFor="expense-category" className="block text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">
            Category <span className="text-rose-500 ml-1">*</span>
          </label>
          <div className="relative">
            <select
              id="expense-category"
              value={formData.category}
              onChange={handleChange('category')}
              className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 font-bold focus:outline-none focus:ring-4 focus:ring-violet-600/5 transition-all cursor-pointer appearance-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>
      </div>

      <Input
        label="Transaction Date"
        id="expense-date"
        type="date"
        value={formData.date}
        onChange={handleChange('date')}
        error={errors.date}
        required
      />

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button type="submit" disabled={submitting} className="flex-[2] py-4 bg-gradient-to-r from-violet-600 to-indigo-600 shadow-xl shadow-violet-600/15 font-black uppercase tracking-widest text-xs">
          {submitting ? 'Synchronizing...' : initialData ? 'Update Record' : 'Log Transaction'}
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel} className="flex-1 py-4 border-slate-200 text-slate-500 font-bold uppercase tracking-widest text-xs hover:bg-slate-50">
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default ExpenseForm;
