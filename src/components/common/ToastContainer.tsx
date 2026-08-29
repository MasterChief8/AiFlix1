import React from 'react';
import { useToastStore } from '../../store/toastStore';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => {
        const iconMap = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
          error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
          info: <Info className="w-5 h-5 text-cyan-400 shrink-0" />
        };

        const borderMap = {
          success: 'border-emerald-500/40 shadow-emerald-950/50',
          error: 'border-rose-500/40 shadow-rose-950/50',
          warning: 'border-amber-500/40 shadow-amber-950/50',
          info: 'border-cyan-500/40 shadow-cyan-950/50'
        };

        const type = t.type || 'info';

        return (
          <div
            key={t.id}
            className={`pointer-events-auto p-4 rounded-2xl bg-[#0e1224]/95 backdrop-blur-md border shadow-xl flex items-start gap-3 animate-in slide-in-from-bottom-5 duration-200 ${borderMap[type]}`}
          >
            {iconMap[type]}
            <div className="flex-1 text-xs">
              <h4 className="font-bold text-white tracking-wide">{t.title}</h4>
              {t.description && <p className="text-slate-300 mt-0.5 leading-relaxed">{t.description}</p>}
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-500 hover:text-white transition-colors cursor-pointer p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

