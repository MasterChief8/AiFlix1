import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { UserRole } from '../../types';
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Crown, 
  Zap, 
  Tv, 
  Film, 
  Clock, 
  Download, 
  Heart, 
  Edit3, 
  Camera, 
  Plus, 
  CreditCard, 
  Smartphone, 
  Laptop, 
  Monitor, 
  CheckCircle2, 
  AlertCircle,
  LogOut,
  Settings,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80'
];

const CREDIT_TOPUP_BUNDLES = [
  { id: 'b-250', credits: 250, price: 4.99, label: 'Starter Pack', bonus: '0% Bonus' },
  { id: 'b-1000', credits: 1000, price: 16.99, label: 'Creator Pack', bonus: '+15% Bonus', popular: true },
  { id: 'b-2500', credits: 2500, price: 34.99, label: 'Studio Master', bonus: '+25% Bonus' }
];

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile, setRole, addCredits, logout } = useAuthStore();
  const { myListIds, watchHistory, downloads } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [editedName, setEditedName] = useState<string>(user.name);
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string>('');
  const [showTopUpModal, setShowTopUpModal] = useState<boolean>(false);
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);
  const [selectedBundle, setSelectedBundle] = useState<string>('b-1000');
  const [isProcessingTopUp, setIsProcessingTopUp] = useState<boolean>(false);

  // Connected devices mock state
  const [devices, setDevices] = useState([
    { id: 'dev-1', name: 'Chrome Browser (Windows 11)', type: 'desktop', location: 'Tokyo, Japan', lastActive: 'Active Now', isCurrent: true },
    { id: 'dev-2', name: 'AIflix Smart Cinema TV 4K', type: 'tv', location: 'Living Room', lastActive: '2 hours ago' },
    { id: 'dev-3', name: 'iPhone 16 Pro (Mobile App)', type: 'mobile', location: 'Tokyo, Japan', lastActive: 'Yesterday' }
  ]);

  const handleSaveName = () => {
    if (!editedName.trim()) return;
    updateProfile({ name: editedName.trim() });
    setIsEditingName(false);
    addToast({
      title: 'Profile Updated',
      description: 'Your display name has been saved.',
      type: 'success'
    });
  };

  const handleSelectAvatar = (url: string) => {
    updateProfile({ avatar: url });
    setShowAvatarModal(false);
    addToast({
      title: 'Avatar Changed',
      description: 'Your persona portrait has been updated.',
      type: 'success'
    });
  };

  const handleCustomAvatarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAvatarUrl.trim()) return;
    updateProfile({ avatar: customAvatarUrl.trim() });
    setShowAvatarModal(false);
    setCustomAvatarUrl('');
    addToast({
      title: 'Avatar Updated',
      description: 'Custom portrait URL applied.',
      type: 'success'
    });
  };

  const handleTopUpCredits = () => {
    const bundle = CREDIT_TOPUP_BUNDLES.find((b) => b.id === selectedBundle);
    if (!bundle) return;

    setIsProcessingTopUp(true);
    setTimeout(() => {
      addCredits(bundle.credits);
      setIsProcessingTopUp(false);
      setShowTopUpModal(false);
      addToast({
        title: 'Credits Added!',
        description: `Successfully added ${bundle.credits} GPU render credits to your account.`,
        type: 'success'
      });
    }, 800);
  };

  const handleRemoveDevice = (deviceId: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== deviceId));
    addToast({
      title: 'Device Disconnected',
      description: 'The session has been terminated.',
      type: 'info'
    });
  };

  const handleCancelSubscription = () => {
    updateProfile({ planStatus: 'canceled' });
    setShowCancelModal(false);
    addToast({
      title: 'Subscription Canceled',
      description: 'Your plan will remain active until the end of the current billing cycle.',
      type: 'info'
    });
  };

  const handleLogout = () => {
    logout();
    addToast({
      title: 'Logged Out',
      description: 'You have been disconnected from the session.',
      type: 'info'
    });
    navigate('/login');
  };

  const creditPercentage = Math.round((user.aiCredits / (user.maxCredits || 1000)) * 100);

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP PROFILE HEADER & ROLE SWITCHER */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#12162e] via-[#0e1224] to-[#0a0d1a] border border-purple-500/30 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Left Avatar & Identity */}
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Avatar with Hover Change Button */}
              <div className="relative group cursor-pointer" onClick={() => setShowAvatarModal(true)}>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-2 border-purple-500/50 shadow-xl group-hover:border-cyan-400 transition-all"
                />
                <div className="absolute inset-0 bg-black/60 rounded-3xl opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-cyan-300 transition-opacity">
                  <Camera className="w-5 h-5" />
                  <span className="text-[10px] font-bold mt-1">Change</span>
                </div>
              </div>

              {/* Name & Details */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  {isEditingName ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="px-3 py-1 rounded-xl bg-[#080a14] border border-cyan-400 text-sm text-white focus:outline-hidden"
                      />
                      <Button size="xs" variant="cyan" onClick={handleSaveName}>Save</Button>
                      <button onClick={() => setIsEditingName(false)} className="text-xs text-slate-400 hover:text-white">Cancel</button>
                    </div>
                  ) : (
                    <>
                      <h1 className="text-xl sm:text-3xl font-extrabold text-white font-display">
                        {user.name}
                      </h1>
                      <button
                        onClick={() => {
                          setEditedName(user.name);
                          setIsEditingName(true);
                        }}
                        className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        title="Edit Display Name"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <Badge variant="purple" size="xs">
                    {user.role.toUpperCase()}
                  </Badge>

                  {user.planStatus === 'active' ? (
                    <Badge variant="green" size="xs">Active Member</Badge>
                  ) : (
                    <Badge variant="solid-dark" size="xs">Canceled</Badge>
                  )}
                </div>

                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-purple-400" /> {user.email}
                  <span className="text-slate-600">•</span>
                  <span>Joined {user.joinedDate || 'Jan 2025'}</span>
                </p>

                {/* Plan Badge */}
                <div className="pt-1 flex items-center gap-2">
                  <span className="text-xs text-cyan-300 font-semibold flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-cyan-400" /> {user.subscriptionPlan || 'Neural Pro'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Persona Switcher & Fast Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
              {/* Persona Switcher Buttons */}
              <div className="p-1 bg-[#080a14] rounded-2xl border border-purple-500/25 flex items-center gap-1">
                {(['viewer', 'creator'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      addToast({
                        title: 'Persona Switched',
                        description: `Now operating as ${r.toUpperCase()}`,
                        type: 'info'
                      });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                      user.role === r
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <Button
                size="sm"
                variant="outline"
                onClick={handleLogout}
                leftIcon={<LogOut className="w-4 h-4 text-rose-400" />}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* 2. THREE-COLUMN DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* COLUMN 1: GPU RENDER CREDIT METER */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-xl space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">AI GPU Credits</h3>
                    <p className="text-xs text-slate-400">Monthly studio generation compute</p>
                  </div>
                </div>

                <Badge variant="cyan" size="xs">
                  {creditPercentage}% Left
                </Badge>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-2xl font-extrabold text-white font-mono">
                    {user.aiCredits} <span className="text-xs font-normal text-slate-400">/ {user.maxCredits || 1000}</span>
                  </span>
                  <span className="text-cyan-400 font-semibold pt-1.5">Refreshes in 12 days</span>
                </div>

                <div className="w-full h-3 bg-[#080a14] rounded-full overflow-hidden p-0.5 border border-purple-500/20">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-400 rounded-full transition-all duration-500 shadow-[0_0_10px_#00f0ff]"
                    style={{ width: `${creditPercentage}%` }}
                  />
                </div>
              </div>

              {/* Breakdown */}
              <div className="p-3 rounded-2xl bg-[#080a14] border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Sora 4K Video Generation:</span>
                  <span className="font-mono text-white font-semibold">120 Credits</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Voice Casting & Dubbing:</span>
                  <span className="font-mono text-white font-semibold">20 Credits</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">LoRA Character Consistency:</span>
                  <span className="font-mono text-white font-semibold">10 Credits</span>
                </div>
              </div>
            </div>

            <Button
              size="md"
              variant="cyan"
              onClick={() => setShowTopUpModal(true)}
              className="w-full justify-center font-bold shadow-lg shadow-cyan-950/60"
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Top Up Render Credits
            </Button>
          </div>

          {/* COLUMN 2: SUBSCRIPTION & BILLING */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-xl space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-500/30 text-purple-400">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">Subscription & Plan</h3>
                    <p className="text-xs text-slate-400">Billing details & membership</p>
                  </div>
                </div>

                <Badge variant={user.planStatus === 'active' ? 'green' : 'solid-dark'} size="xs">
                  {user.planStatus === 'active' ? 'Active' : 'Canceled'}
                </Badge>
              </div>

              {/* Plan Card */}
              <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white font-display">
                    {user.subscriptionPlan || 'Neural Pro'}
                  </span>
                  <span className="text-xs font-mono font-bold text-cyan-300">$14.99 / mo</span>
                </div>
                <p className="text-xs text-slate-400">
                  Next billing date: <strong>September 28, 2026</strong> via Visa ending in •••• 4242
                </p>
              </div>

              {/* Actions Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => navigate('/pricing')}
                  className="p-2.5 rounded-xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 text-left transition-colors cursor-pointer"
                >
                  <div className="font-bold text-cyan-300">Change Plan</div>
                  <div className="text-[10px] text-slate-400">Upgrade or switch</div>
                </button>

                <button
                  onClick={() => setShowCancelModal(true)}
                  className="p-2.5 rounded-xl bg-[#080a14] border border-purple-500/20 hover:border-rose-500 text-left transition-colors cursor-pointer"
                >
                  <div className="font-bold text-rose-400">Cancel Plan</div>
                  <div className="text-[10px] text-slate-400">End subscription</div>
                </button>
              </div>
            </div>

            <Button
              size="md"
              variant="outline"
              onClick={() => navigate('/pricing')}
              className="w-full justify-center font-bold"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              View Plan Comparison
            </Button>
          </div>

          {/* COLUMN 3: PLATFORM ACTIVITY STATS */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-xl space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-950/80 border border-amber-500/30 text-amber-400">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">Library & Activity</h3>
                  <p className="text-xs text-slate-400">Your streaming and collection summary</p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/my-list"
                  className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 transition-colors space-y-1 block"
                >
                  <div className="flex items-center justify-between">
                    <Heart className="w-4 h-4 text-cyan-400" />
                    <span className="text-base font-extrabold text-white font-mono">{myListIds.length}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-300">My Watchlist</div>
                  <div className="text-[10px] text-slate-500">Saved productions</div>
                </Link>

                <Link
                  to="/history"
                  className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 transition-colors space-y-1 block"
                >
                  <div className="flex items-center justify-between">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span className="text-base font-extrabold text-white font-mono">{watchHistory.length}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-300">Watch History</div>
                  <div className="text-[10px] text-slate-500">Resume progress</div>
                </Link>

                <Link
                  to="/downloads"
                  className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 transition-colors space-y-1 block"
                >
                  <div className="flex items-center justify-between">
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span className="text-base font-extrabold text-white font-mono">{downloads.length}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-300">Downloads</div>
                  <div className="text-[10px] text-slate-500">Offline playback</div>
                </Link>

                <Link
                  to="/creator"
                  className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 transition-colors space-y-1 block"
                >
                  <div className="flex items-center justify-between">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-base font-extrabold text-white font-mono">4</span>
                  </div>
                  <div className="text-xs font-bold text-slate-300">AI Projects</div>
                  <div className="text-[10px] text-slate-500">Creator Studio</div>
                </Link>
              </div>
            </div>

            <Button
              size="md"
              variant="outline"
              onClick={() => navigate('/settings')}
              className="w-full justify-center font-bold"
              leftIcon={<Settings className="w-4 h-4" />}
            >
              Account Preferences & Settings
            </Button>
          </div>
        </div>

        {/* 3. ACTIVE CONNECTED DEVICES */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/80 border border-purple-500/25 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Monitor className="w-5 h-5 text-cyan-400" /> Connected Streaming Devices
              </h3>
              <p className="text-xs text-slate-400">Manage all hardware screens linked to your neural profile</p>
            </div>

            <Badge variant="cyan" size="xs">
              {devices.length} / 4 Devices
            </Badge>
          </div>

          <div className="space-y-3 pt-2">
            {devices.map((dev) => (
              <div
                key={dev.id}
                className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 text-slate-300">
                    {dev.type === 'desktop' ? <Laptop className="w-5 h-5" /> : dev.type === 'tv' ? <Tv className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      {dev.name}
                      {dev.isCurrent && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono">
                          Current Device
                        </span>
                      )}
                    </h5>
                    <p className="text-xs text-slate-400">{dev.location} • Last active: {dev.lastActive}</p>
                  </div>
                </div>

                {!dev.isCurrent && (
                  <button
                    onClick={() => handleRemoveDevice(dev.id)}
                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold px-3 py-1.5 rounded-xl hover:bg-rose-950/40 transition-colors cursor-pointer"
                  >
                    Log Out Device
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL 1: AVATAR CUSTOMIZER */}
      <Modal
        isOpen={showAvatarModal}
        onClose={() => setShowAvatarModal(false)}
        title="Customize Persona Portrait"
        maxWidth="lg"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Choose From AI Archetypes</h4>
            <div className="grid grid-cols-4 gap-3">
              {PRESET_AVATARS.map((url, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectAvatar(url)}
                  className="relative rounded-2xl overflow-hidden aspect-square border-2 border-purple-500/30 hover:border-cyan-400 hover:scale-105 transition-all cursor-pointer"
                >
                  <img src={url} alt={`Preset ${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Or Enter Custom Image URL</h4>
            <form onSubmit={handleCustomAvatarSubmit} className="flex gap-2">
              <input
                type="url"
                placeholder="https://example.com/avatar.jpg"
                value={customAvatarUrl}
                onChange={(e) => setCustomAvatarUrl(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
              />
              <Button type="submit" size="sm" variant="cyan">
                Apply URL
              </Button>
            </form>
          </div>
        </div>
      </Modal>

      {/* MODAL 2: TOP-UP CREDITS */}
      <Modal
        isOpen={showTopUpModal}
        onClose={() => setShowTopUpModal(false)}
        title="Purchase GPU Render Credits"
        maxWidth="md"
      >
        <div className="space-y-5">
          <div className="space-y-3">
            {CREDIT_TOPUP_BUNDLES.map((bundle) => (
              <div
                key={bundle.id}
                onClick={() => setSelectedBundle(bundle.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedBundle === bundle.id
                    ? 'bg-purple-950/60 border-cyan-400 shadow-lg'
                    : 'bg-[#080a14] border-purple-500/20 hover:border-purple-500/50'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-sm font-bold text-white">{bundle.label}</h5>
                    {bundle.popular && <Badge variant="cyan" size="xs">Popular</Badge>}
                  </div>
                  <p className="text-xs text-cyan-400 font-mono">+{bundle.credits} GPU Render Credits</p>
                </div>

                <div className="text-right">
                  <div className="text-base font-extrabold text-white font-mono">${bundle.price}</div>
                  <span className="text-[10px] text-emerald-400 font-semibold">{bundle.bonus}</span>
                </div>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            variant="cyan"
            isLoading={isProcessingTopUp}
            onClick={handleTopUpCredits}
            className="w-full justify-center font-bold shadow-lg shadow-cyan-950/70"
            leftIcon={<Zap className="w-4 h-4" />}
          >
            {isProcessingTopUp ? 'Authorizing Payment...' : 'Instant Credit Top-Up'}
          </Button>
        </div>
      </Modal>

      {/* MODAL 3: CANCEL SUBSCRIPTION CONFIRMATION */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Subscription Confirmation"
        maxWidth="md"
      >
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-500 flex items-center justify-center mx-auto text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-bold text-white">Are you sure you want to cancel?</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              You will lose access to 4K Ultra HD streams, Sora 4K generation, and offline downloads at the conclusion of your current billing cycle.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button
              size="md"
              variant="outline"
              onClick={() => setShowCancelModal(false)}
              className="flex-1 justify-center"
            >
              Keep Subscription
            </Button>
            <Button
              size="md"
              variant="danger"
              onClick={handleCancelSubscription}
              className="flex-1 justify-center font-bold"
            >
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

