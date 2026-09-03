import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { 
  Film, 
  Tv, 
  Globe, 
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Award
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-16">
        {/* 1. HERO MANIFESTO */}
        <div className="relative text-center p-8 sm:p-16 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-cyan-300">
            <Award className="w-3.5 h-3.5" /> Cinema Redefined
          </div>

          <div className="space-y-3 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-6xl font-black text-white tracking-tight leading-tight font-display">
              The World's Finest Stories, <br className="hidden sm:inline" />
              Streamed Without Limits.
            </h1>
            <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              AIPHLIX brings you thousands of acclaimed blockbuster movies, award-winning original television series, and groundbreaking documentaries — delivered in pristine 4K Ultra HD and immersive Dolby Atmos audio.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Button
              size="lg"
              variant="primary"
              onClick={() => navigate('/movies')}
              leftIcon={<Film className="w-4 h-4" />}
              className="font-bold shadow-xl"
            >
              Browse Catalog
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/pricing')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View Subscription Plans
            </Button>
          </div>
        </div>

        {/* 2. PLATFORM PILLARS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Film className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Studio Blockbusters & Originals
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              From global theater releases to exclusive AIPHLIX Original productions, enjoy award-winning films featuring Hollywood's most renowned directors and actors.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Tv className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Breathtaking 4K HDR & Spatial Audio
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Experience entertainment as the director intended. HDR10, Dolby Vision, and Dolby Atmos 5.1 multi-channel audio deliver an authentic theater experience at home.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Watch Anywhere, On Any Device
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Seamlessly stream across smart TVs, Apple TV, gaming consoles, mobile phones, and web browsers with instant sync and offline download capability.
            </p>
          </div>
        </div>

        {/* 3. METRICS */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Trusted by Millions Worldwide
            </h2>
            <p className="text-xs text-slate-400">Delivering premier entertainment across 190+ countries</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">10,000+</div>
              <div className="text-xs text-slate-400">Hours of 4K Cinema</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-mono">15M+</div>
              <div className="text-xs text-slate-400">Active Subscribers</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">99.99%</div>
              <div className="text-xs text-slate-400">Global Uptime</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono">190+</div>
              <div className="text-xs text-slate-400">Countries Supported</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
