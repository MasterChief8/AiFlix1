import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'purple' | 'cyan' | 'green' | 'amber' | 'red' | 'outline' | 'solid-dark';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'purple',
  size = 'sm',
  className = ''
}) => {
  const sizeStyles = {
    xs: 'px-1.5 py-0.5 text-[10px] font-bold tracking-wider',
    sm: 'px-2.5 py-0.8 text-xs font-semibold',
    md: 'px-3 py-1 text-xs font-bold'
  };

  const variantStyles = {
    purple: 'bg-purple-950/80 text-purple-300 border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.2)]',
    cyan: 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.2)]',
    green: 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40',
    amber: 'bg-amber-950/80 text-amber-300 border border-amber-500/40',
    red: 'bg-rose-950/80 text-rose-300 border border-rose-500/40',
    outline: 'bg-transparent text-slate-300 border border-slate-700',
    'solid-dark': 'bg-[#090b16] text-slate-200 border border-purple-500/20'
  };

  return (
    <span className={`inline-flex items-center rounded-md uppercase font-mono ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};

