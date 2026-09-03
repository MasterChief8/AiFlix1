import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050608] border-t border-white/5 pt-16 pb-24 md:pb-12 text-slate-400 text-xs">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/5">
          <Logo size="sm" showTagline={true} />
          
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-300">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold text-xs">English (US)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-white transition-colors">Home Billboard</Link></li>
              <li><Link to="/movies" className="hover:text-white transition-colors">Featured Movies</Link></li>
              <li><Link to="/series" className="hover:text-white transition-colors">TV Series</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Subscription Plans</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Account & Apps</h4>
            <ul className="space-y-2">
              <li><Link to="/profile" className="hover:text-white transition-colors">Account Management</Link></li>
              <li><Link to="/my-list" className="hover:text-white transition-colors">My Watchlist</Link></li>
              <li><Link to="/downloads" className="hover:text-white transition-colors">Offline Downloads</Link></li>
              <li><Link to="/settings" className="hover:text-white transition-colors">Playback Settings</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Help & Support</h4>
            <ul className="space-y-2">
              <li><Link to="/help" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ & Questions</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Customer Support</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About AIPHLIX</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Legal & Security</h4>
            <ul className="space-y-2">
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Statement</Link></li>
              <li><a href="#cookies" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Cookie Preferences</a></li>
              <li><a href="#corporate" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Corporate Information</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} AIPHLIX Entertainment Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>4K Ultra HD</span>
            <span>•</span>
            <span>Dolby Atmos</span>
            <span>•</span>
            <span>Dolby Vision</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
