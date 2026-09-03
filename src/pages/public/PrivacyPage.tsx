import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2 border-b border-white/10 pb-6">
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Data Privacy & Protection
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Last Updated: August 2026 • GDPR & CCPA Compliant
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#12141e] border border-white/10 shadow-xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
            <p>
              We collect information you provide directly during account registration (such as name and email), payment information processed securely through PCI-DSS compliant providers, and technical streaming data (such as titles watched, playback progress, device hardware type, and IP address for geolocation compliance).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. How We Use Your Data</h2>
            <p>
              Your data is utilized solely to deliver high-fidelity streaming, resume playback across multiple registered household devices, recommend relevant films and TV series based on your preferences, and process subscription renewals.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Data Security & Encryption</h2>
            <p>
              All personal and payment data is encrypted in transit using TLS 1.3 and at rest with AES-256 encryption. We never sell personal subscriber information to third-party data brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Your Privacy Rights (GDPR & CCPA)</h2>
            <p>
              You maintain full ownership of your personal data. You may request a complete export of your account activity, update your profile credentials, or permanently delete your account and viewing history at any time in Account Settings.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
