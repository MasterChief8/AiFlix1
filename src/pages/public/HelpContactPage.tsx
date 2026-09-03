import React, { useState } from 'react';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { 
  HelpCircle, 
  Search, 
  Mail, 
  Send, 
  ChevronDown, 
  ChevronUp, 
  Tv, 
  CreditCard, 
  ShieldCheck, 
  Headphones, 
  FileQuestion,
  Download
} from 'lucide-react';

interface FaqItem {
  id: string;
  category: 'streaming' | 'billing' | 'account' | 'devices';
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'f-1',
    category: 'streaming',
    question: 'How do I stream in 4K Ultra HD and Dolby Atmos on AIPHLIX?',
    answer: '4K Ultra HD and Dolby Atmos are available on supported titles for subscribers on our Premium 4K HDR plan. Ensure your streaming device and television or soundbar support 4K UHD and Dolby Atmos, and set your playback quality to "Auto" or "4K" in Settings.'
  },
  {
    id: 'f-2',
    category: 'streaming',
    question: 'Can I download movies and episodes to watch offline?',
    answer: 'Yes! Standard and Premium subscribers can download titles to iOS and Android mobile phones and tablets. Look for the download button on any title details page.'
  },
  {
    id: 'f-3',
    category: 'billing',
    question: 'Can I cancel or change my subscription at any time?',
    answer: 'Yes, you can upgrade, downgrade, or cancel your subscription online at any time in your Account Settings. There are no cancellation fees or long-term commitments.'
  },
  {
    id: 'f-4',
    category: 'devices',
    question: 'How many devices can stream simultaneously?',
    answer: 'Basic and Standard plans support up to 2 concurrent streams. The Premium 4K HDR plan supports up to 4 concurrent streams at once for your household.'
  },
  {
    id: 'f-5',
    category: 'account',
    question: 'How do household profiles and parental controls work?',
    answer: 'You can create up to 5 individual profiles per account. Each profile maintains its own watchlist and viewing history. Enable the "Kids Profile" setting on any profile to restrict content to titles rated TV-14, PG, or G.'
  }
];

export const HelpContactPage: React.FC = () => {
  const { addToast } = useToastStore();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('f-1');

  // Contact Form State
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactSubject, setContactSubject] = useState<string>('Playback & Streaming Issue');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const filteredFaqs = FAQS.filter((f) => {
    if (activeCategory !== 'all' && f.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
    }
    return true;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      addToast({
        title: 'Support Request Received',
        description: 'Our customer care team will respond to your email within 2 hours.',
        type: 'success'
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12 space-y-12">
        {/* 1. TOP HEADER & SEARCH */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <Badge variant="cyan" size="md">
            24/7 Subscriber Support
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            How can we help you today?
          </h1>
          <div className="relative pt-2">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search help topics, error codes, streaming playback..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#12141e] border border-white/10 text-sm text-white placeholder-slate-500 shadow-xl focus:outline-hidden focus:border-cyan-400"
            />
          </div>
        </div>

        {/* 2. CATEGORY TILES */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { id: 'streaming', label: 'Streaming & 4K', icon: <Tv className="w-5 h-5 text-cyan-400" /> },
            { id: 'billing', label: 'Billing & Plans', icon: <CreditCard className="w-5 h-5 text-emerald-400" /> },
            { id: 'devices', label: 'Offline & Downloads', icon: <Download className="w-5 h-5 text-amber-400" /> },
            { id: 'account', label: 'Profiles & Security', icon: <ShieldCheck className="w-5 h-5 text-purple-400" /> }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.id ? 'all' : cat.id)}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer space-y-2 ${
                activeCategory === cat.id
                  ? 'bg-white/10 border-cyan-400 shadow-lg'
                  : 'bg-[#12141e] border-white/10 hover:border-white/20'
              }`}
            >
              {cat.icon}
              <h3 className="text-sm font-bold text-white">{cat.label}</h3>
            </button>
          ))}
        </div>

        {/* 3. FAQ LIST */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Frequently Answered Questions</h2>
          <div className="space-y-3">
            {filteredFaqs.map((faq) => (
              <div
                key={faq.id}
                onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                className="p-5 rounded-2xl bg-[#12141e] border border-white/10 cursor-pointer"
              >
                <div className="flex items-center justify-between font-bold text-sm text-white">
                  <span>{faq.question}</span>
                  {openFaqId === faq.id ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
                {openFaqId === faq.id && (
                  <p className="text-xs text-slate-300 leading-relaxed mt-3 pt-3 border-t border-white/10">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 4. CONTACT FORM */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold text-white">Contact Customer Care</h2>
            <p className="text-xs text-slate-400">Can't find the answer you need? Send our support team a direct message.</p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Mercer"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white focus:outline-hidden focus:border-cyan-400"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white focus:outline-hidden focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Subject</label>
              <select
                value={contactSubject}
                onChange={(e) => setContactSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer"
              >
                <option value="Playback & Streaming Issue">Playback & Streaming Quality</option>
                <option value="Billing & Subscription Question">Billing & Subscriptions</option>
                <option value="Device Compatibility">Device Setup & TV Apps</option>
                <option value="General Feedback">General Feedback & Content Suggestions</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Message</label>
              <textarea
                rows={4}
                required
                placeholder="Describe what happened or how we can assist you..."
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white focus:outline-hidden focus:border-cyan-400"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button
                size="md"
                variant="primary"
                type="submit"
                disabled={isSubmitting}
                leftIcon={<Send className="w-4 h-4" />}
              >
                {isSubmitting ? 'Sending Ticket...' : 'Submit Support Request'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
