import React from 'react';

const LoadingSpinner = ({ size = 'md', text }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 animate-fade-in">
      <div className="relative">
        <div className={`${sizeClasses[size]} border-violet-500/20 rounded-full`} />
        <div className={`${sizeClasses[size]} border-t-violet-500 border-r-violet-500/50 rounded-full absolute top-0 left-0 animate-spin shadow-[0_0_15px_rgba(139,92,246,0.3)]`} />
      </div>
      {text && (
        <div className="flex flex-col items-center gap-1">
          <p className="text-sm font-black text-white tracking-widest uppercase text-glow">{text}</p>
          <div className="w-12 h-1 bg-gradient-to-r from-transparent via-violet-500/50 to-transparent rounded-full animate-pulse" />
        </div>
      )}
    </div>
  );
};

export default LoadingSpinner;
