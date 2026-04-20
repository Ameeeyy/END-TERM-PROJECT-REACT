import React from 'react';

const Input = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={id}
          className="block text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1"
        >
          {label}
          {required && <span className="text-rose-500 ml-1">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-violet-600/5 focus:border-violet-600/20 transition-all duration-300 ${
          error ? 'border-rose-500/50 focus:ring-rose-500/10' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-[10px] text-rose-600 font-black uppercase tracking-wider mt-1 ml-1">{error}</p>
      )}
    </div>
  );
};

export default Input;
