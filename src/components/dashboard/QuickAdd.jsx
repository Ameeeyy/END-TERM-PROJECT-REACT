import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import toast from 'react-hot-toast';

const QuickAdd = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description || !amount || Number(amount) <= 0) {
      toast.error('Please enter valid details');
      return;
    }

    setLoading(true);
    try {
      await onAdd({
        description,
        amount: Number(amount),
        category,
        date: new Date().toISOString(),
      });
      
      setDescription('');
      setAmount('');
      setCategory('Food');
      toast.success('Expense recorded! 💸');
    } catch (error) {
      console.error('QuickAdd Error:', error);
      toast.error('Failed to add. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-3xl p-8 border border-slate-200/50 relative overflow-hidden group">
      <div className="absolute -right-8 -top-8 w-24 h-24 bg-violet-600/5 blur-2xl rounded-full" />
      
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-violet-600/10 rounded-lg">
          <PlusCircle size={18} className="text-violet-600" />
        </div>
        <h3 className="text-base font-black text-slate-900 tracking-tight">Quick Ledger</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div className="space-y-4">
          <Input
            placeholder="What did you buy?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="bg-white border-slate-200 focus:bg-white focus:ring-violet-600/20"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="bg-white border-slate-200 focus:bg-white focus:ring-violet-600/20"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600/20 transition-all font-bold"
            >
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
              <option value="Utilities">Utilities</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-xl shadow-violet-600/15 transition-all duration-300"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              Syncing...
            </div>
          ) : (
            'Confirm Purchase'
          )}
        </Button>
      </form>
    </div>
  );
};

export default QuickAdd;
