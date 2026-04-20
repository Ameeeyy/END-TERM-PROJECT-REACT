import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { GraduationCap, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await signup(email, password, name);
      toast.success('Account created! Welcome aboard! 🎓');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.code === 'auth/email-already-in-use'
        ? 'Email is already registered'
        : err.code === 'auth/weak-password'
        ? 'Password is too weak'
        : 'Signup failed. Please try again';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [name, email, password, confirmPassword, signup, navigate]);

  return (
    <div className="min-h-screen bg-[#f8fafc] bg-grid flex items-center justify-center p-4 selection:bg-violet-500/10">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[45%] h-[45%] bg-violet-400/5 rounded-full blur-[130px] animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-[45%] h-[45%] bg-emerald-400/5 rounded-full blur-[130px] animate-pulse" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-[2rem] shadow-2xl shadow-violet-600/20 mb-6 group transition-all duration-500 hover:scale-110">
            <GraduationCap size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Join Academy</h1>
          <p className="text-sm text-slate-400 mt-2 font-bold uppercase tracking-widest leading-relaxed">
            Start tracking your academic empire 🕵️
          </p>
        </div>

        {/* Form */}
        <div className="glass rounded-[2.5rem] p-10 border border-slate-200/50 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-20" />
          
          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 text-xs font-black uppercase tracking-widest text-center animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Cadet Name"
              id="signup-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
            />
            <Input
              label="Academic Email"
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Passphrase"
                id="signup-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 chars"
                required
              />
              <Input
                label="Confirm"
                id="signup-confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 shadow-xl shadow-violet-600/15 font-black uppercase tracking-widest text-xs rounded-2xl mt-4"
              size="lg"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Enlisting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <UserPlus size={16} />
                  Initiate Enrollment
                </span>
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-8 font-bold uppercase tracking-widest">
            Already a member?{' '}
            <Link
              to="/login"
              className="text-violet-600 hover:text-violet-700 font-black transition-all underline underline-offset-4 decoration-2"
            >
              Enter Portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
