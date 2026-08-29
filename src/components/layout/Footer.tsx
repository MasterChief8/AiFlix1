import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { Globe, Share2, Film, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05060b] border-t border-purple-500/15 pt-16 pb-24 md:pb-12 text-slate-400 text-xs">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-800/80">
          <div className="col-span-2 space-y-4">
            <Logo size="md" showTagline={true} />
            <p className="text-slate-400 max-w-sm text-xs leading-relaxed">
              The world’s first unified streaming & generative AI content creator platform. Synthesized in 4K, mastered with spatial acoustics, and built for next-generation digital creators.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-colors" title="AIflix Global">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-purple-400 transition-colors" title="Cinema Feed">
                <Film className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors" title="Share">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Explore OTT</h4>
            <ul className="space-y-2">
              <li><Link to="/movies" className="hover:text-cyan-400 transition-colors">AI Movies</Link></li>
              <li><Link to="/series" className="hover:text-cyan-400 transition-colors">Web Series</Link></li>
              <li><Link to="/search" className="hover:text-cyan-400 transition-colors">Trending Now</Link></li>
              <li><Link to="/pricing" className="hover:text-cyan-400 transition-colors">Subscription Plans</Link></li>
              <li><Link to="/my-list" className="hover:text-cyan-400 transition-colors">My Watchlist</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Creator Studio</h4>
            <ul className="space-y-2">
              <li><Link to="/creator" className="hover:text-purple-400 transition-colors">Studio Dashboard</Link></li>
              <li><Link to="/creator/create" className="hover:text-purple-400 transition-colors">AI Script & Video Wizard</Link></li>
              <li><Link to="/creator/projects" className="hover:text-purple-400 transition-colors">Project Workspaces</Link></li>
              <li><Link to="/creator/analytics" className="hover:text-purple-400 transition-colors">Creator Monetization</Link></li>
              <li><Link to="/pricing" className="hover:text-purple-400 transition-colors">GPU Compute Credits</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Platform & Help</h4>
            <ul className="space-y-2">
              <li><Link to="/faq" className="hover:text-cyan-400 transition-colors">Help Center & FAQ</Link></li>
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">About AIflix</Link></li>
              <li><Link to="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_#10b981]" />
            <span>AI Neural Clusters 99.98% Operational</span>
            <span className="mx-2">•</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> AES-256 Mock Encrypted</span>
          </div>

          <div className="text-slate-500 text-center sm:text-right">
            © {new Date().getFullYear()} AIflix Inc. All rights reserved. Built with <Heart className="w-3 h-3 text-purple-400 inline mx-0.5 fill-purple-400" /> for AI Creators.
          </div>
        </div>
      </div>
    </footer>
  );
};
