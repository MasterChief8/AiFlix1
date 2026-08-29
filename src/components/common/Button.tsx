import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'cyan' | 'outline' | 'ghost' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer active:scale-98';

  const sizeStyles = {
    xs: 'px-2.5 py-1 text-xs gap-1.5',
    sm: 'px-3.5 py-1.5 text-xs gap-2',
    md: 'px-5 py-2.5 text-sm gap-2.5 font-semibold',
    lg: 'px-7 py-3.5 text-base gap-3 font-bold'
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-700 text-white shadow-lg shadow-purple-950/60 hover:shadow-purple-700/50 hover:brightness-110 border border-purple-400/40',
    secondary: 'bg-[#12162a] text-slate-200 hover:bg-[#1a203d] hover:text-white border border-purple-500/20 hover:border-purple-500/40',
    cyan: 'bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 shadow-lg shadow-cyan-950/60 hover:shadow-cyan-500/50 hover:brightness-110 font-bold border border-cyan-300',
    outline: 'bg-transparent text-slate-200 border border-purple-500/40 hover:bg-purple-950/40 hover:text-cyan-300 hover:border-cyan-400/50',
    ghost: 'bg-transparent text-slate-400 hover:text-white hover:bg-slate-800/60',
    danger: 'bg-gradient-to-r from-rose-600 to-rose-700 text-white shadow-lg shadow-rose-950/60 hover:brightness-110 border border-rose-400/30'
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      {children}
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};

