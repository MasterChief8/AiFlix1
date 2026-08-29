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
  Sparkles, 
  Zap, 
  Film, 
  Layers, 
  Crown, 
  ShieldCheck, 
  CreditCard, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Cpu,
  Tv,
  ArrowRight,
  Gift,
  CheckCircle2
} from 'lucide-react';

interface PricingPlan {
  id: string;
  tierRank: number;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  credits: number;
  screens: number;
  quality: string;
  audio: string;
  isPopular?: boolean;
  badge?: string;
  features: string[];
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    tierRank: 0,
    name: 'Neural Free',
    tagline: 'Essential AI streaming & teaser filmmaking for enthusiasts',
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    credits: 50,
    screens: 1,
    quality: '1080p Full HD',
    audio: 'Stereo 2.0',
    features: [
      'Access to curated free AI films & series',
      '1080p Full HD streaming with standard buffer',
      '1 concurrent streaming device',
      '50 monthly GPU creation credits',
      'Community script-to-video generator (10s clips)',
      'Ad-supported experience'
    ]
  },
  {
    id: 'pro',
    tierRank: 1,
    name: 'Neural Pro',
    tagline: 'Unrestricted 4K cinema and regular generative directing',
    monthlyPrice: 14.99,
    annualMonthlyPrice: 11.99,
    credits: 1000,
    screens: 4,
    quality: '4K Ultra HD @ 60 FPS',
    audio: 'Dolby Atmos 5.1 Surround',
    isPopular: true,
    badge: 'MOST POPULAR',
    features: [
      'Unlimited 4K Ultra HD & 60 FPS streaming',
      '100% Ad-free cinema immersion',
      '4 concurrent streaming screens',
      '1,000 monthly GPU render credits',
      'Access to OpenAI Sora 4K & Runway Gen-3 engines',
      'Offline video downloads on 4 devices',
      'Priority streaming queue with zero lag',
      'Suno Neural multi-stem spatial soundtrack'
    ]
  },
  {
    id: 'director',
    tierRank: 2,
    name: 'Studio Director',
    tagline: 'High-end production suite for indie filmmakers & anime studios',
    monthlyPrice: 39.99,
    annualMonthlyPrice: 31.99,
    credits: 5000,
    screens: 8,
    quality: '4K HDR + 8K Master Render',
    audio: 'Dolby Atmos + Binaural Stems',
    badge: 'STUDIO GRADE',
    features: [
      'Everything in Neural Pro plan',
      '5,000 monthly GPU render credits',
      '8 concurrent streaming screens',
      'Custom LoRA persona training (5 slots)',
      'Full commercial monetization & distribution rights',
      'Export multi-layer ProRes & Suno audio stems',
      'Prompt node graph exports & batch rendering',
      'Exclusive access to beta diffusion models'
    ]
  },
  {
    id: 'enterprise',
    tierRank: 3,
    name: 'Quantum Enterprise',
    tagline: 'Dedicated cloud clusters & custom AI pipelines for studios',
    monthlyPrice: 199.99,
    annualMonthlyPrice: 159.99,
    credits: 25000,
    screens: 99,
    quality: '8K Master + ProRes 4444 XQ',
    audio: 'Dolby Atmos 7.1.4 Master',
    badge: 'DEDICATED CLUSTER',
    features: [
      'Dedicated private GPU render cluster node',
      '25,000 monthly GPU render credits',
      'Unlimited concurrent streaming screens',
      'Unlimited custom LoRA character models',
      'White-label OTT streaming channel support',
      'Direct REST & WebSocket Render API access',
      'Custom LLM script fine-tuning',
      '24/7 dedicated solutions architect & SLA'
    ]
  }
];

const COMPARISON_CATEGORIES = [
  {
    category: 'Streaming & Cinema Experience',
    features: [
      { name: 'Video Resolution', free: '1080p HD', pro: '4K Ultra HD @ 60 FPS', director: '4K HDR / 8K Master', enterprise: '8K ProRes XQ' },
      { name: 'Audio Output', free: 'Stereo 2.0', pro: 'Dolby Atmos 5.1', director: 'Dolby Atmos Stems', enterprise: '7.1.4 Master Stems' },
      { name: 'Concurrent Screens', free: '1 Device', pro: '4 Devices', director: '8 Devices', enterprise: 'Unlimited' },
      { name: 'Ad-Free Playback', free: false, pro: true, director: true, enterprise: true },
      { name: 'Offline Downloads', free: false, pro: '4 Devices', director: '8 Devices', enterprise: 'Unlimited' },
      { name: 'Early Access AI Premieres', free: false, pro: true, director: true, enterprise: true }
    ]
  },
  {
    category: 'AI Filmmaking & Creator Studio',
    features: [
      { name: 'Monthly Render Credits', free: '50 Credits', pro: '1,000 Credits', director: '5,000 Credits', enterprise: '25,000 Credits' },
      { name: 'Video Diffusion Engines', free: 'Basic Flux/Pika', pro: 'OpenAI Sora + Gen-3', director: 'All Engines + Beta', enterprise: 'Custom Fine-Tuned' },
      { name: 'Custom Character LoRAs', free: 'None', pro: '1 Slot', director: '5 Slots', enterprise: 'Unlimited Slots' },
      { name: 'Max Scene Clip Length', free: '10 seconds', pro: '30 seconds', director: '60 seconds', enterprise: 'Unlimited' },
      { name: 'Commercial Rights', free: false, pro: 'Non-commercial', director: 'Full Commercial', enterprise: 'Full Studio IP' },
      { name: 'Prompt & Node Export', free: false, pro: false, director: true, enterprise: true }
    ]
  },
  {
    category: 'Support & Infrastructure',
    features: [
      { name: 'Render Queue Priority', free: 'Standard', pro: 'High Priority', director: 'Ultra Fast-Lane', enterprise: 'Dedicated Node' },
      { name: 'Developer REST API', free: false, pro: false, director: 'Basic Rate Limit', enterprise: 'Full API Access' },
      { name: 'Customer Support', free: 'Community Discord', pro: 'Priority Email', director: 'Dedicated Discord', enterprise: '24/7 Phone & SLA' }
    ]
  }
];

const FAQS = [
  {
    q: 'How do GPU Render Credits work?',
    a: 'Each generation action in the AI Creator Studio utilizes render credits based on model complexity and clip duration. For example, a 5-second Sora 4K sequence costs ~10 credits. Credits refresh on the first day of each billing cycle.'
  },
  {
    q: 'Can I switch or cancel my plan at any time?',
    a: 'Yes, absolutely! You can upgrade, downgrade, or cancel your subscription at any time with a single click in your Account Settings. If you cancel, your benefits continue until the end of your billing cycle.'
  },
  {
    q: 'Who owns the intellectual property of the films I create?',
    a: 'On the Studio Director and Quantum Enterprise plans, you retain 100% full commercial ownership and licensing rights of all synthetic characters, script lore, audio stems, and rendered media.'
  },
  {
    q: 'What happens if I exhaust my monthly GPU credits?',
    a: 'You can still stream unlimited cinema without restriction! If you need more creation credits before your monthly refresh, you can purchase instant top-up bundles in the AI Creator Studio starting at $5 for 250 credits.'
  },
  {
    q: 'Which video diffusion models are supported?',
    a: 'AIflix natively integrates OpenAI Sora 4K Ultra, Runway Gen-3 Alpha, Flux.1 Pro, Suno Neural V3 audio synthesis, and ElevenLabs dynamic voice casting engines.'
  }
];

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuthStore();
  const { addToast } = useToastStore();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pro');
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<PricingPlan | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isProcessingCheckout, setIsProcessingCheckout] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google' | 'crypto'>('card');

  // Match current plan from user state
  const currentUserPlanRank = (() => {
    if (user.subscriptionPlan === 'Neural Free' || user.subscriptionPlan === 'Free Trial') return 0;
    if (user.subscriptionPlan === 'Neural Pro' || user.subscriptionPlan === 'Standard AI' || user.subscriptionPlan === 'Ultra Cinema 4K') return 1;
    if (user.subscriptionPlan === 'Studio Director' || user.subscriptionPlan === 'Creator Pro') return 2;
    if (user.subscriptionPlan === 'Quantum Enterprise') return 3;
    return 1;
  })();

  const isCurrentPlan = (plan: PricingPlan) => {
    return user.subscriptionPlan === plan.name || (plan.id === 'pro' && user.subscriptionPlan === 'Ultra Cinema 4K');
  };

  const getCtaLabel = (plan: PricingPlan) => {
    if (isCurrentPlan(plan)) {
      return 'Active Subscription';
    }
    if (plan.tierRank > currentUserPlanRank) {
      return plan.id === 'pro' ? 'Start 7-Day Free Trial' : `Upgrade to ${plan.name}`;
    }
    if (plan.tierRank < currentUserRank()) {
      return `Downgrade to ${plan.name}`;
    }
    return `Select ${plan.name}`;
  };

  function currentUserRank() {
    return currentUserPlanRank;
  }

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'AIFLIX20') {
      setDiscountPercent(20);
      addToast({
        title: 'Coupon Applied!',
        description: '20% lifetime discount applied to checkout.',
        type: 'success'
      });
    } else {
      addToast({
        title: 'Invalid Coupon',
        description: 'Try coupon code "AIFLIX20" for 20% off.',
        type: 'error'
      });
    }
  };

  const handleConfirmSubscription = () => {
    if (!selectedPlanForCheckout) return;

    setIsProcessingCheckout(true);
    setTimeout(() => {
      updateProfile({
        subscriptionPlan: selectedPlanForCheckout.name as any,
        planStatus: 'active',
        aiCredits: selectedPlanForCheckout.credits,
        maxCredits: selectedPlanForCheckout.credits
      });

      setIsProcessingCheckout(false);
      const updatedName = selectedPlanForCheckout.name;
      setSelectedPlanForCheckout(null);

      addToast({
        title: 'Subscription Activated!',
        description: `You are now active on ${updatedName}. ${selectedPlanForCheckout.credits} GPU credits refreshed!`,
        type: 'success'
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      {/* 1. HERO HEADER & BILLING TOGGLE */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs font-bold text-cyan-300">
          <Sparkles className="w-3.5 h-3.5" /> Next-Generation AI Cinema & Directing Subscriptions
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight font-display">
            Direct the Future. <br />
            <span className="gradient-aiflix-text">Stream in 4K Ultra HD.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Choose the subscription plan that fits your viewing and generative filmmaking ambitions. Switch or cancel anytime.
          </p>
        </div>

        {/* Billing Cycle Switcher */}
        <div className="inline-flex items-center gap-2 p-1.5 bg-[#0e1224] rounded-2xl border border-purple-500/30 shadow-xl">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly Billing
          </button>

          <button
            onClick={() => setBillingCycle('annual')}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              billingCycle === 'annual'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wide">
              Save 20% + 2 Mo Free
            </span>
          </button>
        </div>
      </div>

      {/* 2. SUBSCRIPTION CARDS GRID (WITH SELECTED PLAN STATE) */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_PLANS.map((plan) => {
            const isCurrent = isCurrentPlan(plan);
            const isSelected = selectedPlanId === plan.id;
            const price = billingCycle === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
            const ctaLabel = getCtaLabel(plan);

            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`relative rounded-3xl flex flex-col justify-between p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'bg-gradient-to-b from-[#161c38] to-[#0d1020] border-2 border-emerald-400 shadow-2xl shadow-emerald-950/50 scale-100 lg:scale-105 z-10 ring-2 ring-emerald-400/30'
                    : isSelected
                    ? 'bg-gradient-to-b from-[#141830] to-[#0d1020] border-2 border-cyan-400 shadow-2xl shadow-cyan-950/60 scale-100 lg:scale-105 z-10 ring-2 ring-cyan-400/30'
                    : plan.isPopular
                    ? 'bg-gradient-to-b from-[#101428] to-[#0d1020] border border-purple-500/50 hover:border-cyan-400'
                    : 'bg-[#0e1224]/80 hover:bg-[#12162c] border border-purple-500/30 hover:border-purple-500/60'
                }`}
              >
                {/* Badge Tag */}
                {isCurrent ? (
                  <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                    <span className="px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-950/80 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> ACTIVE SUBSCRIPTION
                    </span>
                  </div>
                ) : plan.badge ? (
                  <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-lg ${
                        plan.isPopular
                          ? 'bg-cyan-400 text-slate-950 shadow-cyan-950/80'
                          : 'bg-purple-600 text-white shadow-purple-950/80'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                ) : null}

                <div className="space-y-4">
                  {/* Plan Name & Tagline */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                        {plan.name}
                      </h3>
                      {isSelected && !isCurrent && (
                        <Badge variant="cyan" size="xs">Selected</Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1 min-h-[32px] leading-relaxed">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="py-2 border-y border-purple-500/20">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                        ${price.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        / month {billingCycle === 'annual' && plan.monthlyPrice > 0 && <span className="text-[10px] text-emerald-400 block sm:inline">(billed annually)</span>}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-2 text-[11px] text-cyan-300 font-semibold">
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{plan.credits.toLocaleString()} GPU Render Credits/mo</span>
                    </div>
                  </div>

                  {/* Highlights Spec Pills */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="p-2 rounded-xl bg-[#080a14] border border-purple-500/20 text-slate-300 flex items-center gap-1.5 truncate">
                      <Tv className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span className="truncate">{plan.screens} {plan.screens === 1 ? 'Screen' : 'Screens'}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-[#080a14] border border-purple-500/20 text-slate-300 flex items-center gap-1.5 truncate">
                      <Film className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{plan.quality.split(' ')[0]}</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                      Included Features:
                    </div>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Action */}
                <div className="pt-6">
                  <Button
                    size="md"
                    variant={isCurrent ? 'secondary' : isSelected ? 'cyan' : plan.isPopular ? 'cyan' : 'primary'}
                    disabled={isCurrent}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (plan.id === 'enterprise') {
                        navigate('/creator');
                      } else {
                        setSelectedPlanForCheckout(plan);
                      }
                    }}
                    className="w-full justify-center font-bold shadow-lg"
                    leftIcon={isCurrent ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : undefined}
                    rightIcon={!isCurrent ? <ArrowRight className="w-4 h-4" /> : undefined}
                  >
                    {ctaLabel}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. DETAILED FEATURE COMPARISON TABLE */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 mt-24 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Plan Feature Matrix
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Compare all streaming, GPU compute, and studio rendering specifications side-by-side
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl bg-[#0e1224]/80 border border-purple-500/30 shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-purple-500/20 bg-[#080a14]">
                <th className="p-4 sm:p-5 text-sm font-extrabold text-white w-1/3">Features & Tools</th>
                <th className="p-4 sm:p-5 text-xs font-extrabold text-slate-300 text-center">Neural Free</th>
                <th className="p-4 sm:p-5 text-xs font-extrabold text-cyan-400 text-center bg-purple-950/30">Neural Pro</th>
                <th className="p-4 sm:p-5 text-xs font-extrabold text-purple-300 text-center">Studio Director</th>
                <th className="p-4 sm:p-5 text-xs font-extrabold text-amber-300 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_CATEGORIES.map((cat, idx) => (
                <React.Fragment key={idx}>
                  {/* Category Header Row */}
                  <tr className="bg-[#12162c] border-t border-b border-purple-500/20">
                    <td colSpan={5} className="px-5 py-2.5 text-xs font-extrabold text-cyan-300 uppercase tracking-wider">
                      {cat.category}
                    </td>
                  </tr>

                  {/* Feature Rows */}
                  {cat.features.map((row, fIdx) => (
                    <tr
                      key={fIdx}
                      className="border-b border-purple-500/10 hover:bg-[#141830] transition-colors"
                    >
                      <td className="p-4 sm:px-5 text-xs font-medium text-slate-200">
                        {row.name}
                      </td>

                      {/* Free */}
                      <td className="p-4 text-xs text-center font-mono text-slate-400">
                        {typeof row.free === 'boolean' ? (
                          row.free ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />
                        ) : (
                          row.free
                        )}
                      </td>

                      {/* Pro */}
                      <td className="p-4 text-xs text-center font-mono text-cyan-300 font-bold bg-purple-950/20">
                        {typeof row.pro === 'boolean' ? (
                          row.pro ? <Check className="w-4 h-4 text-cyan-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />
                        ) : (
                          row.pro
                        )}
                      </td>

                      {/* Director */}
                      <td className="p-4 text-xs text-center font-mono text-purple-300 font-bold">
                        {typeof row.director === 'boolean' ? (
                          row.director ? <Check className="w-4 h-4 text-purple-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />
                        ) : (
                          row.director
                        )}
                      </td>

                      {/* Enterprise */}
                      <td className="p-4 text-xs text-center font-mono text-amber-300 font-bold">
                        {typeof row.enterprise === 'boolean' ? (
                          row.enterprise ? <Check className="w-4 h-4 text-amber-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />
                        ) : (
                          row.enterprise
                        )}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. FAQ ACCORDION SECTION */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 mt-24 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs text-purple-400 font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" /> Frequently Answered Questions
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Got Questions? We’ve Got Answers.
          </h2>
        </div>

        <div className="space-y-3 pt-4">
          {FAQS.map((faq, i) => {
            const isOpen = openFaqIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl bg-[#0e1224]/80 border border-purple-500/25 overflow-hidden transition-all shadow-md"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-xs sm:text-sm font-bold text-white hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-cyan-400 shrink-0 ml-2" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-purple-500/10 pt-3 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. CHECKOUT / UPGRADE MODAL */}
      <Modal
        isOpen={!!selectedPlanForCheckout}
        onClose={() => setSelectedPlanForCheckout(null)}
        title={
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-cyan-400" />
            <span>Complete Subscription to {selectedPlanForCheckout?.name}</span>
          </div>
        }
        maxWidth="lg"
      >
        {selectedPlanForCheckout && (
          <div className="space-y-5">
            {/* Plan Summary Header */}
            <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">{selectedPlanForCheckout.name}</h4>
                <p className="text-xs text-slate-400">
                  {billingCycle === 'annual' ? 'Annual Plan (20% Off)' : 'Monthly Plan'}
                </p>
                <div className="text-xs text-cyan-400 font-mono mt-1">
                  +{selectedPlanForCheckout.credits.toLocaleString()} GPU Credits Included
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-extrabold text-white font-mono">
                  $
                  {(
                    (billingCycle === 'annual'
                      ? selectedPlanForCheckout.annualMonthlyPrice
                      : selectedPlanForCheckout.monthlyPrice) * (1 - discountPercent / 100)
                  ).toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-400">/ month</div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Select Payment Method
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'card', label: 'Credit Card', icon: <CreditCard className="w-4 h-4" /> },
                  { id: 'apple', label: 'Apple Pay', icon: <span> Pay</span> },
                  { id: 'google', label: 'Google Pay', icon: <span>G Pay</span> },
                  { id: 'crypto', label: 'Solana/USDC', icon: <Cpu className="w-4 h-4" /> }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      paymentMethod === pm.id
                        ? 'bg-purple-600 text-white border-cyan-400 shadow-md'
                        : 'bg-[#080a14] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {pm.icon}
                    <span className="text-[10px] truncate">{pm.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Gift className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Promo Code (Try 'AIFLIX20')"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white uppercase placeholder-slate-500 focus:outline-hidden focus:border-cyan-400 font-mono"
                />
              </div>
              <Button type="submit" size="sm" variant="outline">
                Apply
              </Button>
            </form>

            {/* Price Breakdown */}
            <div className="p-3 rounded-xl bg-[#080a14] border border-slate-800 text-xs space-y-1.5 font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Base Rate:</span>
                <span>${(billingCycle === 'annual' ? selectedPlanForCheckout.annualMonthlyPrice : selectedPlanForCheckout.monthlyPrice).toFixed(2)}/mo</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo Discount ({discountPercent}%):</span>
                  <span>-${((billingCycle === 'annual' ? selectedPlanForCheckout.annualMonthlyPrice : selectedPlanForCheckout.monthlyPrice) * 0.2).toFixed(2)}/mo</span>
                </div>
              )}
              <div className="flex justify-between text-white font-bold border-t border-slate-800 pt-1.5">
                <span>Total Due Today:</span>
                <span className="text-cyan-300">
                  ${((billingCycle === 'annual' ? selectedPlanForCheckout.annualMonthlyPrice * 12 : selectedPlanForCheckout.monthlyPrice) * (1 - discountPercent / 100)).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <Button
                size="lg"
                variant="cyan"
                isLoading={isProcessingCheckout}
                onClick={handleConfirmSubscription}
                className="w-full justify-center font-bold shadow-lg shadow-cyan-950/70"
                rightIcon={<Sparkles className="w-4 h-4" />}
              >
                {isProcessingCheckout ? 'Authorizing Neural Node...' : 'Confirm & Activate Subscription'}
              </Button>

              <p className="text-[10px] text-center text-slate-400">
                🔒 256-bit SSL Encrypted • Instant Activation • Cancel Anytime
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
