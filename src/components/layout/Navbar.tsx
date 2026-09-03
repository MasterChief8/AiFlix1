import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { useAuthStore } from '../../store/authStore';
import { 
  Search, 
  Bell, 
  Settings, 
  LogOut, 
  User, 
  Bookmark, 
  Clock, 
  Download,
  Users,
  Check,
  CreditCard
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const { user, switchProfile } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const mockNotifications = [
    { id: 'n1', title: 'New Arrival: Interstellar Odyssey', message: 'Now streaming in 4K Ultra HD and Dolby Atmos.', timestamp: '2 hours ago', unread: true },
    { id: 'n2', title: 'Severance Colony Season Finale', message: 'The thrilling conclusion is now available.', timestamp: '1 day ago', unread: false },
    { id: 'n3', title: 'Recommended For You', message: 'Based on your recent watch: Now You See Me.', timestamp: '3 days ago', unread: false }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsProfileOpen(false);
    setIsNotifOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Movies', path: '/movies' },
    { label: 'TV Series', path: '/series' },
    { label: 'My List', path: '/my-list' }
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-2xl shadow-black/90'
          : 'bg-gradient-to-b from-[#06070a]/95 via-[#06070a]/70 to-transparent py-4'
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Brand & Desktop Navigation Tabs */}
        <div className="flex items-center gap-6 sm:gap-8 shrink-0">
          <Logo size="sm" showTagline={false} />

          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white font-bold shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Search Icon */}
          <button
            onClick={() => navigate('/search')}
            className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Search Catalog"
            title="Search"
          >
            <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {mockNotifications.some((n) => n.unread) && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 shadow-sm" />
              )}
            </button>

            {isNotifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsNotifOpen(false)} />
                <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-[#12141e] border border-white/10 shadow-2xl shadow-black/90 p-4 z-50 animate-in fade-in zoom-in-95 space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Notifications</span>
                    <Link to="/notifications" className="text-[10px] text-cyan-400 hover:underline">View All</Link>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto text-xs">
                    {mockNotifications.map((notif) => (
                      <div key={notif.id} className="p-2.5 rounded-xl bg-[#181b28] border border-white/5 space-y-1">
                        <div className="font-bold text-slate-200 text-[11px]">{notif.title}</div>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{notif.message}</p>
                        <div className="text-[9px] text-slate-500 font-mono">{notif.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* User Profile & Household Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center p-0.5 rounded-full border border-white/20 hover:border-white/50 transition-colors cursor-pointer shrink-0"
              aria-label="User Profile"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full object-cover"
              />
            </button>

            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-[#12141e] border border-white/10 shadow-2xl shadow-black/90 p-3.5 z-50 animate-in fade-in zoom-in-95 space-y-3">
                  {/* Current Active User Info */}
                  <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-white/20" />
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold text-white truncate">{user.name}</div>
                      <div className="text-[10px] text-cyan-300 font-mono">{user.subscriptionPlan}</div>
                    </div>
                  </div>

                  {/* Switch Household Profile Section (Netflix Style) */}
                  <div className="space-y-1.5 pb-2 border-b border-white/10">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">
                      Switch Profile
                    </div>
                    <div className="space-y-1">
                      {user.profiles.map((prof) => (
                        <button
                          key={prof.id}
                          onClick={() => {
                            switchProfile(prof.id);
                            setIsProfileOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl transition-all text-xs cursor-pointer ${
                            user.activeProfileId === prof.id
                              ? 'bg-white/10 text-white font-bold'
                              : 'text-slate-300 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img src={prof.avatar} alt={prof.name} className="w-6 h-6 rounded-lg object-cover" />
                            <span className="truncate">{prof.name}</span>
                            {prof.isKids && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded-xs bg-amber-400/20 text-amber-300 font-bold">KIDS</span>
                            )}
                          </div>
                          {user.activeProfileId === prof.id && (
                            <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Standard Navigation Links */}
                  <div className="space-y-1 text-xs">
                    <Link to="/profile" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      <User className="w-4 h-4 text-slate-400" />
                      <span>Account & Profiles</span>
                    </Link>
                    <Link to="/pricing" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      <CreditCard className="w-4 h-4 text-slate-400" />
                      <span>Plans & Subscription</span>
                    </Link>
                    <Link to="/my-list" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      <Bookmark className="w-4 h-4 text-slate-400" />
                      <span>Watchlist</span>
                    </Link>
                    <Link to="/history" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>Watch History</span>
                    </Link>
                    <Link to="/downloads" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      <Download className="w-4 h-4 text-slate-400" />
                      <span>Downloads</span>
                    </Link>
                    <Link to="/settings" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>Settings</span>
                    </Link>
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <Link to="/login" className="flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-950/40 text-xs font-semibold transition-colors">
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out of AIPHLIX</span>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
