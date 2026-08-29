import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  side?: 'right' | 'left' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  children,
  side = 'right',
  size = 'md'
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-xl',
    full: 'max-w-full'
  };

  const isBottom = side === 'bottom';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      <div className={`fixed inset-y-0 ${side === 'left' ? 'left-0' : 'right-0'} max-w-full flex ${isBottom ? 'inset-x-0 bottom-0 top-auto' : ''}`}>
        <div
          className={`w-screen ${!isBottom ? sizeStyles[size] : 'h-[80vh]'} bg-[#0a0d1a] border-l border-purple-500/30 p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in ${
            side === 'left' ? 'slide-in-from-left' : isBottom ? 'slide-in-from-bottom' : 'slide-in-from-right'
          } duration-300`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            {title && <div className="text-base font-bold text-white tracking-wide">{title}</div>}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-auto cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 py-6 overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
};

