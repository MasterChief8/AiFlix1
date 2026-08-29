import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: React.ReactNode;
  variant?: 'purple' | 'cyan' | 'amber' | 'rose' | 'emerald';
  subtext?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  variant = 'purple',
  subtext
}) => {
  const variantMap = {
    purple: 'border-purple-500/30 text-purple-400 bg-purple-950/30 shadow-purple-950/40',
    cyan: 'border-cyan-500/30 text-cyan-400 bg-cyan-950/30 shadow-cyan-950/40',
    amber: 'border-amber-500/30 text-amber-400 bg-amber-950/30 shadow-amber-950/40',
    rose: 'border-rose-500/30 text-rose-400 bg-rose-950/30 shadow-rose-950/40',
    emerald: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/30 shadow-emerald-950/40'
  };

  return (
    <div
      className={`p-6 rounded-3xl bg-[#0e1224] border shadow-xl flex flex-col justify-between space-y-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl ${variantMap[variant]}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase font-bold tracking-wider text-slate-400">{title}</span>
        {icon && <div className="p-2.5 rounded-2xl bg-[#090b16] border border-purple-500/20">{icon}</div>}
      </div>

      <div className="space-y-1">
        <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">{value}</div>
        {(change || subtext) && (
          <div className="flex items-center gap-2 text-xs">
            {change && (
              <span
                className={`font-bold flex items-center gap-1 font-mono ${
                  isPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {change}
              </span>
            )}
            {subtext && <span className="text-slate-400 text-[11px] truncate">{subtext}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

