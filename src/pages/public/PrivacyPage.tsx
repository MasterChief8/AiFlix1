import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2 border-b border-purple-500/20 pb-6">
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Data Privacy & Biometric Security
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Last Updated: August 2026 • GDPR & CCPA Compliant
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0e1224]/80 border border-purple-500/25 shadow-xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">1. Information We Collect</h2>
            <p>
              We collect account registration data (name, email address, password hashes), payment transactional details via PCI-DSS compliant gateways, streaming telemetry (watch history, resume timestamps, device type), and generative studio inputs (prompts, LoRA tokens, script files).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">2. Zero-Retention AI Training Guarantee</h2>
            <p>
              AIflix maintains a strict zero-retention guarantee: your private creative prompts, custom character weights, voice dubbing audio samples, and unreleased scripts are <strong>never</strong> used to train public foundation models or shared with third-party advertising brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">3. Biometric & Voice Clone Safeguards</h2>
            <p>
              Synthetic voice embeddings created through ElevenLabs integrations and 3D facial mesh LoRAs are encrypted at rest using AES-256 and accessible solely by your authenticated profile session.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white font-display">4. GDPR & CCPA Your Rights</h2>
            <p>
              You have the right to request access to, export (via our 1-click JSON GDPR Export tool in Platform Settings), rectify, or permanently delete your account and all associated generative media assets at any time.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

