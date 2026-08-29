import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { UserRole } from '../../types';
import { User, Sparkles, ChevronDown } from 'lucide-react';

export const PersonaSwitcher: React.FC = () => {
  const { user, setRole } = useAuthStore();
  const { addToast } = useToastStore();
  const [isOpen, setIsOpen] = useState(false);

  const personas: { role: UserRole; label: string; desc: string; icon: React.ReactNode; color: string }[] = [
    {
      role: 'viewer',
      label: 'Viewer (Subscriber)',
      desc: 'Consumer streaming experience, My List, Watch History',
      icon: <User className="w-4 h-4" />,
      color: 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30'
    },
    {
      role: 'creator',
      label: 'Creator Studio Lead',
      desc: 'AI filmmaking pipeline & royalty analytics',
      icon: <Sparkles className="w-4 h-4" />,
      color: 'text-purple-400 bg-purple-950/60 border-purple-500/30'
    }
  ];

  const handleSelectRole = (role: UserRole) => {
    setRole(role);
    setIsOpen(false);
    addToast({
      title: `Switched to ${role.toUpperCase()} Persona`,
      description: `Active permissions and navigation adjusted for ${role}.`,
      type: 'info'
    });
  };

  const currentPersona = personas.find((p) => p.role === user.role) || personas[0];

  return (
    <div className="relative shrink-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-xl bg-[#0e1224] border border-purple-500/30 hover:border-purple-400 text-xs font-semibold transition-all shadow-md cursor-pointer select-none"
        title="Switch Demo Persona"
        aria-label="Switch Demo Persona"
      >
        <span className={`p-1 rounded-md ${currentPersona.color} shrink-0`}>
          {currentPersona.icon}
        </span>
        <div className="text-left hidden md:block">
          <div className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">Role</div>
          <div className="text-white font-bold capitalize mt-0.5 leading-none">{user.role}</div>
        </div>
        <ChevronDown className="w-3 h-3 text-slate-400 shrink-0 hidden sm:block" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-[#0a0d1a] border border-purple-500/40 shadow-2xl shadow-purple-950/90 p-2 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-1">
            <div className="px-3 py-2 text-[10px] uppercase tracking-wider font-extrabold text-cyan-400 border-b border-slate-800">
              Select Demo Access Role
            </div>

            {personas.map((p) => (
              <button
                key={p.role}
                onClick={() => handleSelectRole(p.role)}
                className={`w-full text-left p-2.5 rounded-xl transition-colors flex items-start gap-2.5 cursor-pointer ${
                  user.role === p.role ? 'bg-purple-950/60 border border-purple-500/40' : 'hover:bg-slate-900 text-slate-300'
                }`}
              >
                <div className={`p-2 rounded-lg mt-0.5 shrink-0 ${p.color}`}>{p.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white flex items-center justify-between gap-1">
                    <span className="truncate">{p.label}</span>
                    {user.role === p.role && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded-xs bg-purple-600 text-white font-mono shrink-0">ACTIVE</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5 line-clamp-2">{p.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
