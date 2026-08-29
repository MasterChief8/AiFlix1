import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { 
  Sparkles, 
  Film, 
  Cpu, 
  Users, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-16">
        {/* 1. HERO MANIFESTO */}
        <div className="relative text-center p-8 sm:p-16 rounded-3xl bg-gradient-to-b from-[#181230] via-[#0e1224] to-[#07080e] border border-purple-500/30 shadow-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/30 text-xs font-bold text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" /> The Cinema Revolution Has Arrived
          </div>

          <div className="space-y-3 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-6xl font-extrabold text-white font-display tracking-tight leading-tight">
              Pioneering the Next Century of <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">AI Cinema</span>
            </h1>
            <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              AIflix was founded on a singular conviction: that generative artificial intelligence will democratize Hollywood-scale storytelling, allowing visionary independent creators worldwide to produce 4K theatrical productions from a single laptop.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Button
              size="lg"
              variant="cyan"
              onClick={() => navigate('/movies')}
              leftIcon={<Film className="w-4 h-4" />}
              className="font-bold shadow-xl shadow-cyan-950/80"
            >
              Explore AI Catalog
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/creator')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Enter AI Creator Studio
            </Button>
          </div>
        </div>

        {/* 2. PLATFORM PILLARS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/80 border border-purple-500/25 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-white font-display">
              Cluster Compute Infrastructure
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Powered by our dedicated cluster of 128x NVIDIA H100 SXM5 GPUs, AIflix delivers real-time 4K video diffusion transcoding, sub-50ms inference latency, and Dolby Atmos binaural mastering.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/80 border border-purple-500/25 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-white font-display">
              70% Creator Revenue Share
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              We return 70% of subscription revenue directly to generative filmmakers. Creators earn based on total stream minutes, subscriber acclaim, and transparent decentralized ledger accounting.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/80 border border-purple-500/25 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-white font-display">
              Ethical AI & LoRA Provenance
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Every synthetic actor, character mesh, and voice clone on AIflix is cryptographically verified for consent, ethical training lineage, and complete IP protection.
            </p>
          </div>
        </div>

        {/* 3. PLATFORM MILESTONES */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              Platform Growth & Milestones
            </h2>
            <p className="text-xs text-slate-400">Expanding generative cinema boundaries since 2024</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono">1.2M+</div>
              <div className="text-xs text-slate-300 font-bold">Global Subscribers</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-mono">4,500+</div>
              <div className="text-xs text-slate-300 font-bold">AI Movies & Episodes</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">$4.8M</div>
              <div className="text-xs text-slate-300 font-bold">Paid to AI Filmmakers</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono">128x</div>
              <div className="text-xs text-slate-300 font-bold">H100 GPU Cluster Nodes</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

