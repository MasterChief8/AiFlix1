import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { PersonaSwitcher } from './PersonaSwitcher';
import { useAuthStore } from '../../store/authStore';
import { useAdminStore } from '../../store/adminStore';
import { 
  Search, 
  Bell, 
  Sparkles, 
  Settings, 
  LogOut, 
  User, 
  Bookmark, 
  Clock, 
  Download,
  Menu,
  X
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { user } = useAuthStore();
  const { notifications } = useAdminStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    setIsNotifOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Movies', path: '/movies' },
    { label: 'Series', path: '/series' },
    { label: 'My List', path: '/my-list' },
    { label: 'Pricing', path: '/pricing' }
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-2.5 sm:py-3 shadow-xl shadow-black/80'
          : 'bg-gradient-to-b from-black/95 via-black/60 to-transparent py-3 sm:py-4'
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand & Desktop Navigation */}
        <div className="flex items-center gap-4 sm:gap-8 shrink-0">
          <Logo size="sm" showTagline={false} />

          <nav className="hidden md:flex items-center gap-5 lg:gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-wider transition-colors hover:text-[#00f0ff] ${
                    isActive ? 'text-[#00f0ff] glow-text-cyan font-bold' : 'text-slate-300'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* AI Studio CTA Button (Desktop) */}
          <Link
            to="/creator"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300 hover:text-white hover:border-purple-400 text-xs font-bold transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Studio</span>
          </Link>

          {/* Search Icon */}
          <button
            onClick={() => navigate('/search')}
            className="p-2 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 transition-colors cursor-pointer"
            aria-label="Search Catalog"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {notifications.some((n) => !n.read) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00f0ff]" />
              )}
            </button>

            {isNotifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsNotifOpen(false)} />
                <div className="absolute right-0 mt-2 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-[#0e1224] border border-purple-500/30 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Notifications</span>
                    <Link to="/notifications" className="text-[10px] text-cyan-400 hover:underline">View All</Link>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-2.5 rounded-xl bg-[#090b16] border border-slate-800/80 space-y-1">
                        <div className="font-bold text-slate-200 text-[11px]">{notif.title}</div>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{notif.message}</p>
                        <div className="text-[9px] text-purple-400 font-mono">{notif.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Persona Switcher Component */}
          <PersonaSwitcher />

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center p-0.5 rounded-full border border-purple-500/40 hover:border-cyan-400 transition-colors cursor-pointer shrink-0"
              aria-label="User Profile"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover shrink-0"
              />
            </button>

            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-[#0e1224] border border-purple-500/30 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 space-y-3">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-purple-500/40" />
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold text-white truncate">{user.name}</div>
                      <div className="text-[10px] text-cyan-300 font-mono">{user.subscriptionPlan}</div>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <Link to="/profile" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                      <User className="w-4 h-4 text-purple-400" />
                      <span>My Profile</span>
                    </Link>
                    <Link to="/my-list" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                      <Bookmark className="w-4 h-4 text-cyan-400" />
                      <span>Watchlist</span>
                    </Link>
                    <Link to="/history" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                      <Clock className="w-4 h-4 text-emerald-400" />
                      <span>Watch History</span>
                    </Link>
                    <Link to="/downloads" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                      <Download className="w-4 h-4 text-amber-400" />
                      <span>Downloads</span>
                    </Link>
                    <Link to="/settings" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Settings</span>
                    </Link>
                  </div>

                  <div className="pt-2 border-t border-slate-800">
                    <Link to="/login" className="flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-950/40 text-xs font-semibold transition-colors">
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-nav border-t border-slate-800 px-6 py-4 space-y-4 animate-in slide-in-from-top-4">
          <nav className="flex flex-col gap-3 text-xs font-bold uppercase tracking-wider">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `py-2 transition-colors ${isActive ? 'text-[#00f0ff]' : 'text-slate-300 hover:text-white'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/creator" className="py-2 text-purple-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> AI Creator Studio
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
