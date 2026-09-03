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
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer active:scale-[0.98]';

  const sizeStyles = {
    xs: 'px-2.5 py-1 text-xs gap-1.5',
    sm: 'px-3.5 py-1.5 text-xs gap-2',
    md: 'px-5 py-2.5 text-sm gap-2.5 font-semibold',
    lg: 'px-7 py-3 text-base gap-3 font-bold'
  };

  const variantStyles = {
    // Apple TV+ / Netflix Style High-Contrast Hero Primary Button
    primary: 'bg-white text-slate-950 hover:bg-slate-200 shadow-md shadow-black/50 font-bold border border-white/20',
    // High-End Frosted Glassmorphism Secondary
    secondary: 'bg-white/10 hover:bg-white/18 text-white backdrop-blur-md border border-white/10 hover:border-white/25 shadow-sm',
    // Refined Cyan Studio Accent
    cyan: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold shadow-md shadow-cyan-950/40 border border-cyan-300/40',
    // Refined Minimalist Outline
    outline: 'bg-transparent text-slate-200 border border-white/20 hover:bg-white/10 hover:border-white/40 hover:text-white',
    // Sleek Ghost Action
    ghost: 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5',
    // Refined Crimson Danger
    danger: 'bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-950/50 border border-rose-400/20'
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
