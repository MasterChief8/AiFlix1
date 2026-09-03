import React from 'react';
import { FileText } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2 border-b border-white/10 pb-6">
          <div className="inline-flex items-center gap-2 text-xs text-cyan-400 font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" /> Legal & Terms
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Last Updated: August 2026 • Effective Date: January 1, 2025
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#12141e] border border-white/10 shadow-xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, subscribing to, or streaming content on the AIPHLIX platform ("Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not access or use the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Subscription & Billing</h2>
            <p>
              AIPHLIX memberships automatically renew each month or year depending on your selected plan until canceled. You may cancel your subscription at any time through your Account Settings. Access to the streaming catalog will continue through the end of your current billing period.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Streaming Rights & Content License</h2>
            <p>
              AIPHLIX grants subscribers a limited, non-exclusive, non-transferable license to access and stream movies and TV series for personal, non-commercial entertainment only. Offline downloads are permitted solely within authorized mobile and tablet applications.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Account Security & Household Sharing</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials and restricting access to authorized members of your household. Simultaneous stream limits vary by plan tier (2 screens on Basic and Standard, 4 screens on Premium).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Limitation of Liability</h2>
            <p>
              AIPHLIX provides streaming content on an "as is" and "as available" basis without warranties of uninterrupted transmission or zero buffering across third-party internet service providers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
