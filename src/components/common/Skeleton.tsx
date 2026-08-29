import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'rect' | 'circle' | 'card' | 'poster';
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'rect' }) => {
  const variantStyles = {
    rect: 'rounded-xl',
    circle: 'rounded-full',
    card: 'rounded-2xl aspect-video w-full',
    poster: 'rounded-2xl aspect-[2/3] w-full'
  };

  return (
    <div
      className={`relative overflow-hidden bg-slate-900/80 border border-purple-500/10 ${variantStyles[variant]} ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-purple-500/10 to-transparent animate-[shimmer_1.8s_infinite]" />
    </div>
  );
};

