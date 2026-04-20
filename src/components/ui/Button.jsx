import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-95';

  const variants = {
    primary:
      'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-600/20',
    secondary:
      'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/5',
    danger:
      'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-lg shadow-red-500/20',
    ghost:
      'bg-transparent hover:bg-white/5 text-slate-400 hover:text-white',
    success:
      'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/20',
    outline:
      'bg-transparent border border-white/10 hover:border-violet-500/50 text-slate-300 hover:text-white hover:bg-violet-500/5',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[10px] uppercase tracking-widest',
    md: 'px-5 py-3 text-xs uppercase tracking-widest',
    lg: 'px-8 py-4 text-sm uppercase tracking-widest',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
