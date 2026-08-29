import React, { useState } from 'react';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { 
  HelpCircle, 
  Search, 
  MessageSquare, 
  Mail, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Tv, 
  Zap, 
  CreditCard, 
  ShieldCheck, 
  Headphones, 
  FileQuestion,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

interface FaqItem {
  id: string;
  category: 'streaming' | 'creator' | 'billing' | 'tech';
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'f-1',
    category: 'streaming',
    question: 'How are AIflix movies and series generated?',
    answer: 'Every title on AIflix is conceived, directed, scripted, and rendered utilizing cutting-edge neural diffusion foundation models (such as OpenAI Sora 4K, Runway Gen-3 Alpha, and Flux.1 Pro) combined with Suno V3 acoustic scores and ElevenLabs 48kHz neural voice masters.'
  },
  {
    id: 'f-2',
    category: 'streaming',
    question: 'Can I watch AIflix titles offline without internet?',
    answer: 'Yes! Subscribers on the Creator Pro and Ultra Cinema 4K tiers can download movies and episodic series in up to 4K Ultra HD for offline playback on mobile, tablet, and desktop devices.'
  },
  {
    id: 'f-3',
    category: 'creator',
    question: 'How do I submit my own AI-generated film to AIflix?',
    answer: 'You can use the built-in 9-Step AI Filmmaking Pipeline Wizard in the AI Creator Studio (/creator/wizard) to produce, score, and upscale your feature. Once rendered, click "Submit for Curation" to route your project into our editorial review queue.'
  },
  {
    id: 'f-4',
    category: 'creator',
    question: 'What is the Creator Revenue Share model?',
    answer: 'AIflix creators earn up to 70% of subscription revenue pool based on cumulative watch minutes, subscriber engagement metrics, and community tipping.'
  },
  {
    id: 'f-5',
    category: 'billing',
    question: 'How do GPU Render Compute Credits work?',
    answer: 'Credits are consumed when executing scene diffusion, LoRA character training, and voice mastering. Neural Pro plans include 1,000 monthly credits, with top-up bundles available anytime starting at $4.99.'
  },
  {
    id: 'f-6',
    category: 'billing',
    question: 'Can I cancel or change my subscription anytime?',
    answer: 'Yes, subscriptions can be upgraded, downgraded, or canceled at any moment from your Profile & Settings page with zero cancellation penalties or lock-in contracts.'
  }
];

export const HelpContactPage: React.FC = () => {
  const { addToast } = useToastStore();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'streaming' | 'creator' | 'billing' | 'tech'>('all');
  const [expandedFaq, setExpandedFaq] = useState<string | null>('f-1');

  // Contact Form State
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [category, setCategory] = useState<string>('Playback & Streaming');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const filteredFaqs = FAQS.filter((f) => {
    if (selectedCategory !== 'all' && f.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
    }
    return true;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      addToast({
        title: 'Support Ticket Dispatched',
        description: 'Ticket #TCK-8924 opened. An AIflix specialist will follow up via email within 2 hours.',
        type: 'success'
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-12">
        {/* 1. HERO SEARCH HEADER */}
        <div className="relative text-center p-8 sm:p-14 rounded-3xl bg-gradient-to-b from-[#161b38] via-[#0e1224] to-[#07080e] border border-purple-500/30 shadow-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-xs font-bold text-cyan-300">
            <HelpCircle className="w-3.5 h-3.5" /> AIflix Help Center & 24/7 Support Desk
          </div>

          <div className="space-y-2 max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
              How Can We Assist Your Experience?
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Find instant answers about 4K neural streaming, AI Creator Studio workflows, GPU credits, and account security.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-purple-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search knowledge base (e.g. 4K streaming, render credits, downloads)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#080a14] border border-purple-500/40 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400 shadow-xl"
            />
          </div>

          {/* Direct Support Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-4">
            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1 text-left">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs">
                <Headphones className="w-4 h-4" /> 24/7 Live Desk
              </div>
              <p className="text-[11px] text-slate-400">Instant AI triage & human escalation</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1 text-left">
              <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
                <MessageCircle className="w-4 h-4" /> Discord Creators
              </div>
              <p className="text-[11px] text-slate-400">Join 45,000+ AI film directors</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1 text-left">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs">
                <Mail className="w-4 h-4" /> Email Dispatch
              </div>
              <p className="text-[11px] text-slate-400">support@aiflix.ai</p>
            </div>
          </div>
        </div>

        {/* 2. FAQS & CATEGORIES SECTION */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white font-display">
                Frequently Asked Questions
              </h2>
              <p className="text-xs text-slate-400">Curated answers to the most common subscriber and creator questions</p>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                { id: 'all', label: 'All Topics' },
                { id: 'streaming', label: 'Streaming & Audio' },
                { id: 'creator', label: 'Creator Studio' },
                { id: 'billing', label: 'Billing & Credits' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    selectedCategory === tab.id
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-[#0e1224] border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isExpanded = expandedFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-[#12162e] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-white font-display">
                      {faq.question}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-purple-500/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. CONTACT & TICKET SUBMISSION FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl">
          <div className="space-y-4">
            <div className="p-2.5 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 w-fit">
              <MessageSquare className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display">
                Open a Support Ticket
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Can't find what you need in our knowledge base? Send a direct transmission to our engineering and support specialists.
              </p>
            </div>

            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Average response turnaround: <strong>&lt; 45 minutes</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>Priority escalation for Creator Pro subscribers</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleContactSubmit} className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Aman Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Contact Email</label>
                <input
                  type="email"
                  required
                  placeholder="aman@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Inquiry Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400"
                >
                  <option value="Playback & Streaming">Playback & Streaming Error</option>
                  <option value="Creator Studio Pipeline">Creator Studio Pipeline Bug</option>
                  <option value="GPU Credits & Billing">GPU Credits & Billing</option>
                  <option value="Account & Security">Account & Security 2FA</option>
                  <option value="Press & Business">Press & Business Inquiries</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="Brief summary of inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Message Description</label>
              <textarea
                rows={4}
                required
                placeholder="Provide detailed information regarding the issue or inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 leading-relaxed"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                size="md"
                variant="cyan"
                isLoading={isSubmitting}
                leftIcon={<Send className="w-4 h-4" />}
                className="font-bold shadow-lg shadow-cyan-950/80"
              >
                {isSubmitting ? 'Transmitting Ticket...' : 'Submit Support Ticket'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

