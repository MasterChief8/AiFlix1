import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { 
  Check, 
  X, 
  Crown, 
  ShieldCheck, 
  CreditCard, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Tv,
  Download,
  Smartphone
} from 'lucide-react';

interface PricingPlan {
  id: string;
  name: 'Basic with Ads' | 'Standard Full HD' | 'Premium 4K HDR';
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  screens: number;
  quality: string;
  audio: string;
  downloads: boolean;
  isPopular?: boolean;
  badge?: string;
  features: string[];
}

const OTT_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan_basic',
    name: 'Basic with Ads',
    tagline: 'Great entertainment value with minimal commercial breaks in crisp Full HD',
    monthlyPrice: 6.99,
    annualMonthlyPrice: 5.59,
    screens: 2,
    quality: '1080p Full HD',
    audio: 'Stereo Sound',
    downloads: false,
    features: [
      'Full catalog of movies, TV shows, and documentaries',
      'Watch on phone, tablet, laptop, and smart TV',
      '2 simultaneous streaming devices',
      'Full HD 1080p resolution',
      'Cancel online anytime with no penalty'
    ]
  },
  {
    id: 'plan_standard',
    name: 'Standard Full HD',
    tagline: 'Unrestricted ad-free cinema with offline downloads for travel',
    monthlyPrice: 13.99,
    annualMonthlyPrice: 11.19,
    screens: 2,
    quality: '1080p Full HD',
    audio: '5.1 Surround Sound',
    downloads: true,
    isPopular: true,
    badge: 'MOST POPULAR',
    features: [
      'Unlimited 100% ad-free movies and series',
      'Full HD 1080p streaming across all displays',
      'Download up to 100 titles to watch offline',
      '2 simultaneous streaming devices',
      'Spatial 5.1 surround sound audio',
      'Personalized family profiles'
    ]
  },
  {
    id: 'plan_premium',
    name: 'Premium 4K HDR',
    tagline: 'The ultimate cinematic immersion with 4K Ultra HD, Dolby Vision, and Dolby Atmos',
    monthlyPrice: 19.99,
    annualMonthlyPrice: 15.99,
    screens: 4,
    quality: '4K Ultra HD + HDR10 / Dolby Vision',
    audio: 'Dolby Atmos Spatial Audio',
    downloads: true,
    badge: 'ULTIMATE CINEMA',
    features: [
      'Breathtaking 4K Ultra HD & Dolby Vision picture quality',
      'Immersive Dolby Atmos spatial audio soundstage',
      'Watch on 4 supported devices simultaneously',
      'Download on up to 6 supported devices',
      'Unlimited ad-free movies, series, and live specials',
      'First access to new AIPHLIX Original releases'
    ]
  }
];

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuthStore();
  const { addToast } = useToastStore();

  const [isAnnual, setIsAnnual] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(OTT_PRICING_PLANS[1]);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleSubscribe = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setShowCheckoutModal(true);
  };

  const handleConfirmSubscription = () => {
    setIsProcessing(true);
    setTimeout(() => {
      updateProfile({
        subscriptionPlan: selectedPlan.name
      });
      setIsProcessing(false);
      setShowCheckoutModal(false);
      addToast({
        title: 'Plan Updated Successfully',
        description: `You are now subscribed to ${selectedPlan.name}.`,
        type: 'success'
      });
    }, 1000);
  };

  const faqs = [
    {
      q: 'What is AIPHLIX and how does it work?',
      a: 'AIPHLIX is a premium cinema and television streaming service offering thousands of blockbuster movies, award-winning series, and original productions across all your devices.'
    },
    {
      q: 'How does the billing cycle work?',
      a: 'Subscriptions are billed on a monthly or annual basis depending on your preference. You can switch plans or cancel online anytime with zero cancellation fees.'
    },
    {
      q: 'Can I download movies to watch offline?',
      a: 'Yes! Both Standard and Premium plans allow you to download movies and TV episodes directly to your iOS, Android, or tablet devices for offline travel.'
    },
    {
      q: 'Which devices can I stream on?',
      a: 'AIPHLIX is available on Smart TVs, Apple TV, Amazon Fire Stick, Chromecast, PlayStation, Xbox, iOS, Android, and all modern desktop web browsers.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-12">
        {/* 1. HEADER & ANNUAL TOGGLE */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" size="md">
            Flexible Plans. Cancel Anytime.
          </Badge>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight font-display">
            Choose the Perfect Streaming Plan
          </h1>

          <p className="text-sm sm:text-base text-slate-300">
            Stream unlimited movies and series in 4K Ultra HD with Dolby Atmos audio.
          </p>

          {/* Monthly vs Annual Toggle */}
          <div className="pt-3 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-[#12141e] border border-white/10 shadow-lg">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                !isAnnual ? 'bg-white text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                isAnnual ? 'bg-white text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-extrabold">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* 2. PRICING CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {OTT_PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const isCurrent = user.subscriptionPlan === plan.name;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 lg:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 ${
                  plan.isPopular
                    ? 'bg-[#12141e] border-2 border-cyan-400 shadow-2xl shadow-cyan-950/40 md:-translate-y-2'
                    : 'bg-[#0e1019] border border-white/10 hover:border-white/20'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{plan.tagline}</p>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-black text-white font-mono">${price.toFixed(2)}</span>
                    <span className="text-xs text-slate-400 font-semibold">/ month</span>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Video Quality:</span>
                      <span className="font-bold text-white font-mono">{plan.quality}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Screens at once:</span>
                      <span className="font-bold text-white font-mono">{plan.screens}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Audio Format:</span>
                      <span className="font-bold text-white font-mono">{plan.audio}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">Downloads:</span>
                      <span className="font-bold text-white font-mono">{plan.downloads ? 'Supported' : 'No'}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                    <div className="font-bold text-slate-300 uppercase text-[10px] tracking-wider">Features Included:</div>
                    {plan.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  size="md"
                  variant={plan.isPopular ? 'primary' : 'secondary'}
                  onClick={() => handleSubscribe(plan)}
                  className="w-full justify-center font-bold"
                  disabled={isCurrent}
                >
                  {isCurrent ? 'Current Active Plan' : `Select ${plan.name}`}
                </Button>
              </div>
            );
          })}
        </div>

        {/* 3. FEATURE COMPARISON TABLE */}
        <div className="max-w-5xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl space-y-6">
          <h3 className="text-xl font-extrabold text-white text-center">Full Plan Comparison</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase text-[10px]">
                  <th className="py-3 px-4">Feature</th>
                  <th className="py-3 px-4 text-center">Basic</th>
                  <th className="py-3 px-4 text-center text-cyan-400">Standard</th>
                  <th className="py-3 px-4 text-center text-amber-400">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Monthly Price</td>
                  <td className="py-3 px-4 text-center font-mono">$6.99</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-cyan-300">$13.99</td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-amber-300">$19.99</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Video Quality</td>
                  <td className="py-3 px-4 text-center">1080p HD</td>
                  <td className="py-3 px-4 text-center text-white">1080p Full HD</td>
                  <td className="py-3 px-4 text-center text-white font-bold">4K UHD + HDR</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Ad-Free Viewing</td>
                  <td className="py-3 px-4 text-center text-slate-500"><X className="w-4 h-4 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-emerald-400"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-emerald-400"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Simultaneous Screens</td>
                  <td className="py-3 px-4 text-center font-mono">2</td>
                  <td className="py-3 px-4 text-center font-mono">2</td>
                  <td className="py-3 px-4 text-center font-mono font-bold">4</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Dolby Atmos Audio</td>
                  <td className="py-3 px-4 text-center text-slate-500"><X className="w-4 h-4 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-slate-500"><X className="w-4 h-4 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-emerald-400"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Offline Downloads</td>
                  <td className="py-3 px-4 text-center text-slate-500"><X className="w-4 h-4 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-emerald-400"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="py-3 px-4 text-center text-emerald-400"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. FAQ ACCORDION */}
        <div className="max-w-3xl mx-auto space-y-4">
          <h3 className="text-xl font-extrabold text-white text-center">Frequently Asked Questions</h3>
          <div className="space-y-2.5">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[#12141e] border border-white/10 cursor-pointer"
                onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
              >
                <div className="flex items-center justify-between font-bold text-xs sm:text-sm text-white">
                  <span>{faq.q}</span>
                  {openFaqIndex === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
                {openFaqIndex === i && (
                  <p className="text-xs text-slate-300 leading-relaxed mt-2.5 pt-2.5 border-t border-white/10">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      <Modal
        isOpen={showCheckoutModal}
        onClose={() => setShowCheckoutModal(false)}
        title={`Confirm Subscription — ${selectedPlan.name}`}
        maxWidth="md"
      >
        <div className="space-y-4 text-xs text-slate-300">
          <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/10 space-y-2">
            <div className="flex justify-between font-bold text-white text-sm">
              <span>{selectedPlan.name} ({isAnnual ? 'Annual' : 'Monthly'})</span>
              <span className="font-mono text-cyan-300">
                ${(isAnnual ? selectedPlan.annualMonthlyPrice * 12 : selectedPlan.monthlyPrice).toFixed(2)}
              </span>
            </div>
            <p className="text-slate-400">Billed {isAnnual ? 'annually' : 'monthly'}. Cancel anytime in Account Settings.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white">Mastercard •••• 4242</span>
            </div>
            <Badge variant="green" size="xs">Ready</Badge>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button size="sm" variant="ghost" onClick={() => setShowCheckoutModal(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={handleConfirmSubscription}
              disabled={isProcessing}
            >
              {isProcessing ? 'Activating Plan...' : `Subscribe for $${(isAnnual ? selectedPlan.annualMonthlyPrice * 12 : selectedPlan.monthlyPrice).toFixed(2)}`}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
