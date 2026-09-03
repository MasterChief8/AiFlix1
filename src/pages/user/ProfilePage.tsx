import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { 
  User, 
  Mail, 
  Crown, 
  Tv, 
  Clock, 
  Download, 
  Bookmark, 
  Edit3, 
  Plus, 
  CreditCard, 
  Smartphone, 
  Laptop, 
  CheckCircle2, 
  LogOut,
  Settings,
  Shield
} from 'lucide-react';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=300&auto=format&fit=crop&q=80'
];

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile, addProfile, switchProfile, logout } = useAuthStore();
  const { myListIds, watchHistory, downloads } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [editedName, setEditedName] = useState<string>(user.name);
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);
  const [showAddProfileModal, setShowAddProfileModal] = useState<boolean>(false);
  const [newProfileName, setNewProfileName] = useState<string>('');
  const [newProfileIsKids, setNewProfileIsKids] = useState<boolean>(false);

  // Connected devices mock state
  const [devices, setDevices] = useState([
    { id: 'dev-1', name: 'Smart Cinema TV (Living Room)', type: 'tv', location: 'Home Network', lastActive: 'Active Now', isCurrent: true },
    { id: 'dev-2', name: 'MacBook Pro 16" (Chrome)', type: 'desktop', location: 'Tokyo, Japan', lastActive: '2 hours ago' },
    { id: 'dev-3', name: 'iPhone 16 Pro (AIPHLIX App)', type: 'mobile', location: 'Tokyo, Japan', lastActive: 'Yesterday' }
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
      description: 'Your profile picture has been updated.',
      type: 'success'
    });
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;
    addProfile(newProfileName.trim(), newProfileIsKids);
    setShowAddProfileModal(false);
    setNewProfileName('');
    setNewProfileIsKids(false);
    addToast({
      title: 'Profile Created',
      description: `"${newProfileName.trim()}" is now ready to stream.`,
      type: 'success'
    });
  };

  const handleSignOutDevice = (deviceId: string, devName: string) => {
    setDevices(devices.filter((d) => d.id !== deviceId));
    addToast({
      title: 'Device Signed Out',
      description: `"${devName}" was removed from your account.`,
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-12 space-y-8">
        {/* 1. TOP PROFILE HEADER CARD */}
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {/* Avatar with click to change */}
              <div className="relative group cursor-pointer" onClick={() => setShowAvatarModal(true)}>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/20 shadow-xl group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 rounded-2xl bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                  Change
                </div>
              </div>

              {/* Name & Account Details */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {isEditingName ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="px-3 py-1 rounded-xl bg-[#090a0f] border border-white/20 text-white font-bold text-lg focus:outline-hidden focus:border-cyan-400"
                        autoFocus
                      />
                      <Button size="xs" variant="primary" onClick={handleSaveName}>Save</Button>
                      <Button size="xs" variant="ghost" onClick={() => setIsEditingName(false)}>Cancel</Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl sm:text-3xl font-black text-white">{user.name}</h1>
                      <button
                        onClick={() => {
                          setEditedName(user.name);
                          setIsEditingName(true);
                        }}
                        className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                        title="Edit Name"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{user.email}</span>
                  <span>•</span>
                  <span>Member since {user.joinedDate}</span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Badge variant="cyan" size="sm">
                    <Crown className="w-3 h-3 mr-1" /> {user.subscriptionPlan}
                  </Badge>
                  <Badge variant="green" size="sm">
                    Active Subscription
                  </Badge>
                </div>
              </div>
            </div>

            {/* Top Quick Actions */}
            <div className="flex items-center gap-2.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigate('/settings')}
                leftIcon={<Settings className="w-4 h-4" />}
              >
                Settings
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                leftIcon={<LogOut className="w-4 h-4" />}
              >
                Sign Out
              </Button>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-center sm:text-left">
            <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                <span>Watchlist</span>
                <Bookmark className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">{myListIds.length}</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                <span>Watched Titles</span>
                <Clock className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">{watchHistory.length}</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                <span>Downloads</span>
                <Download className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-extrabold text-white font-mono">{downloads.length}</div>
            </div>
          </div>
        </div>

        {/* 2. FAMILY & KIDS PROFILES */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Household Profiles</h3>
              <p className="text-xs text-slate-400">Share your subscription with up to 5 family members with individual watchlists and history.</p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowAddProfileModal(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Add Profile
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {user.profiles.map((prof) => (
              <div
                key={prof.id}
                onClick={() => switchProfile(prof.id)}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer space-y-2 relative ${
                  user.activeProfileId === prof.id
                    ? 'bg-white/10 border-cyan-400 shadow-xl'
                    : 'bg-[#090a0f] border-white/10 hover:border-white/20'
                }`}
              >
                {user.activeProfileId === prof.id && (
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[9px] font-extrabold">
                    CURRENT
                  </div>
                )}
                <img
                  src={prof.avatar}
                  alt={prof.name}
                  className="w-16 h-16 rounded-xl object-cover mx-auto border border-white/20 shadow-md"
                />
                <h4 className="text-sm font-bold text-white truncate">{prof.name}</h4>
                <div className="text-[10px] text-slate-400">
                  {prof.isKids ? 'Kids Content Filter' : 'Full Catalog Access'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. SUBSCRIPTION & BILLING */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Plan & Billing</h3>
              <p className="text-xs text-slate-400">Manage your subscription tier, billing period, and payment methods.</p>
            </div>
            <Button
              size="sm"
              variant="primary"
              onClick={() => navigate('/pricing')}
            >
              Change Plan
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-1">
              <span className="text-slate-400">Current Tier</span>
              <div className="text-base font-bold text-white">{user.subscriptionPlan}</div>
              <p className="text-slate-500">4K Ultra HD + Dolby Atmos • 4 Screens</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-1">
              <span className="text-slate-400">Monthly Payment</span>
              <div className="text-base font-bold text-white">$19.99 / month</div>
              <p className="text-slate-500">Next renewal: September 28, 2026</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-1">
              <span className="text-slate-400">Payment Method</span>
              <div className="text-base font-bold text-white flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-cyan-400" /> Mastercard •••• 4242
              </div>
              <p className="text-slate-500">Auto-renewal enabled</p>
            </div>
          </div>
        </div>

        {/* 4. CONNECTED STREAMING DEVICES */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-5">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-lg font-bold text-white">Registered Streaming Devices</h3>
            <p className="text-xs text-slate-400">Manage devices authorized to stream and download offline content.</p>
          </div>

          <div className="space-y-3">
            {devices.map((d) => (
              <div
                key={d.id}
                className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 flex items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white/5 text-cyan-400 border border-white/10">
                    {d.type === 'tv' ? <Tv className="w-4 h-4" /> : d.type === 'desktop' ? <Laptop className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <span>{d.name}</span>
                      {d.isCurrent && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded-xs bg-cyan-400 text-slate-950 font-bold">THIS DEVICE</span>
                      )}
                    </div>
                    <div className="text-slate-400 text-[11px]">{d.location} • Last active {d.lastActive}</div>
                  </div>
                </div>

                {!d.isCurrent && (
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => handleSignOutDevice(d.id, d.name)}
                  >
                    Sign Out
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AVATAR PICKER MODAL */}
      <Modal
        isOpen={showAvatarModal}
        onClose={() => setShowAvatarModal(false)}
        title="Choose a Profile Avatar"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {PRESET_AVATARS.map((url, i) => (
              <img
                key={i}
                src={url}
                alt="Avatar option"
                onClick={() => handleSelectAvatar(url)}
                className="w-full aspect-square rounded-2xl object-cover border-2 border-transparent hover:border-cyan-400 hover:scale-105 transition-all cursor-pointer shadow-lg"
              />
            ))}
          </div>
        </div>
      </Modal>

      {/* ADD PROFILE MODAL */}
      <Modal
        isOpen={showAddProfileModal}
        onClose={() => setShowAddProfileModal(false)}
        title="Add a Household Profile"
        maxWidth="sm"
      >
        <form onSubmit={handleCreateProfile} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Profile Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Maya, Guest, Kids"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#090a0f] border border-white/15 text-xs text-white focus:outline-hidden focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#090a0f] border border-white/10">
            <input
              type="checkbox"
              id="kidsCheckbox"
              checked={newProfileIsKids}
              onChange={(e) => setNewProfileIsKids(e.target.checked)}
              className="w-4 h-4 rounded-md accent-cyan-400 cursor-pointer"
            />
            <label htmlFor="kidsCheckbox" className="text-xs text-slate-300 cursor-pointer">
              <strong>Kids Profile?</strong> Show only titles rated TV-14, PG, or G.
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button size="sm" variant="ghost" onClick={() => setShowAddProfileModal(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit">
              Create Profile
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
