import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Film, Tv, Bookmark, User } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const tabs = [
    { label: 'Home', path: '/', icon: <Home className="w-5 h-5" /> },
    { label: 'Movies', path: '/movies', icon: <Film className="w-5 h-5" /> },
    { label: 'Series', path: '/series', icon: <Tv className="w-5 h-5" /> },
    { label: 'My List', path: '/my-list', icon: <Bookmark className="w-5 h-5" /> },
    { label: 'Account', path: '/profile', icon: <User className="w-5 h-5" /> }
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#06070a]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 safe-area-pb">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            end={tab.path === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
                isActive
                  ? 'text-white scale-105 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`
            }
          >
            {tab.icon}
            <span className="text-[10px] font-medium tracking-wide">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};
