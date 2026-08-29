import React from 'react';
import { FileText } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2 border-b border-purple-500/20 pb-6">
          <div className="inline-flex items-center gap-2 text-xs text-cyan-400 font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" /> Legal & Commercial Terms
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Last Updated: August 2026 • Effective Date: January 1, 2025
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0e1224]/80 border border-purple-500/25 shadow-xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, subscribing to, or utilizing the AIflix streaming platform and AI Creator Studio Suite ("Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not access or use the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">2. Intellectual Property & AI Generation Ownership</h2>
            <p>
              Creators retain 100% intellectual property ownership of the original text prompts, scripts, character designs, and final rendered productions created through the AIflix Studio Suite. By publishing a title to the public catalog, you grant AIflix a non-exclusive, worldwide license to stream, transcode, and distribute your production to platform subscribers in exchange for participation in the Creator Revenue Share Pool.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">3. Permissible Use of GPU Compute & Foundation Models</h2>
            <p>
              Users agree not to utilize AIflix compute nodes for the generation of non-consensual deepfakes, violent hate speech, unauthorized copyrighted character counterfeits, or malware. Violation of our AI safety policies results in immediate account termination, forfeiture of pending creator payouts, and permanent IP banning.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">4. Subscription Billing & Credits Policy</h2>
            <p>
              Subscriptions automatically renew at the beginning of each billing cycle unless canceled prior to the renewal date. GPU compute credit bundles purchased as one-off additions never expire while an account remains in good standing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">5. Limitation of Liability</h2>
            <p>
              AIflix provides streaming feeds and GPU generation services on an "as is" and "as available" basis. We are not liable for transient network disruptions, cloud provider API outages, or generative hallucination artifacts.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

