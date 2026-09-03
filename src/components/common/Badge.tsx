import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'purple' | 'cyan' | 'green' | 'amber' | 'red' | 'outline' | 'solid-dark' | 'glass';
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
    xs: 'px-1.5 py-0.5 text-[9px] font-bold tracking-wider',
    sm: 'px-2 py-0.5 text-[11px] font-semibold tracking-wide',
    md: 'px-2.5 py-1 text-xs font-bold tracking-wide'
  };

  const variantStyles = {
    purple: 'bg-purple-950/50 text-purple-200 border border-purple-500/30',
    cyan: 'bg-cyan-950/50 text-cyan-200 border border-cyan-500/30',
    green: 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/30',
    amber: 'bg-amber-950/50 text-amber-300 border border-amber-500/30',
    red: 'bg-rose-950/50 text-rose-300 border border-rose-500/30',
    outline: 'bg-transparent text-slate-300 border border-white/20',
    'solid-dark': 'bg-[#141624] text-slate-200 border border-white/10',
    glass: 'bg-white/10 text-white backdrop-blur-md border border-white/15'
  };

  return (
    <span className={`inline-flex items-center rounded-md uppercase font-mono ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};
