import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { 
  Sliders, 
  Tv, 
  Volume2, 
  Subtitles, 
  ShieldCheck, 
  Bell, 
  Key, 
  Smartphone, 
  Download, 
  Trash2, 
  Check, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Sparkles, 
  QrCode,
  Lock,
  RefreshCw
} from 'lucide-react';

type SettingsTab = 'playback' | 'audio' | 'subtitles' | 'security' | 'notifications';

export const SettingsPage: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<SettingsTab>('playback');

  // Playback Preferences (loaded from user state or defaults)
  const [defaultQuality, setDefaultQuality] = useState<string>(user.preferences?.defaultQuality || '4K');
  const [autoplayNext, setAutoplayNext] = useState<boolean>(user.preferences?.autoplayNext ?? true);
  const [autoplayPreviews, setAutoplayPreviews] = useState<boolean>(user.preferences?.autoplayPreviews ?? true);
  const [hardwareAcceleration, setHardwareAcceleration] = useState<boolean>(true);
  const [hdrColorMode, setHdrColorMode] = useState<boolean>(true);

  // Audio Preferences
  const [defaultAudioTrack, setDefaultAudioTrack] = useState<string>('English [AI Dub]');
  const [spatialAudio, setSpatialAudio] = useState<boolean>(true);
  const [dialogueEnhance, setDialogueEnhance] = useState<boolean>(true);
  const [volumeNormalization, setVolumeNormalization] = useState<boolean>(false);

  // Subtitle Customizer Preferences
  const [defaultSubtitle, setDefaultSubtitle] = useState<string>(user.preferences?.defaultSubtitleLang || 'English');
  const [subtitleSize, setSubtitleSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [subtitleColor, setSubtitleColor] = useState<string>('#ffffff');
  const [subtitleBgOpacity, setSubtitleBgOpacity] = useState<number>(75);
  const [subtitleFont, setSubtitleFont] = useState<string>('font-sans');

  // Notification Preferences
  const [emailAlerts, setEmailAlerts] = useState<boolean>(user.preferences?.emailAlerts ?? true);
  const [renderCompletionPush, setRenderCompletionPush] = useState<boolean>(true);
  const [billingAlerts, setBillingAlerts] = useState<boolean>(true);
  const [weeklyDigest, setWeeklyDigest] = useState<boolean>(false);

  // Security & 2FA State
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(false);
  const [show2FAModal, setShow2FAModal] = useState<boolean>(false);
  const [totpCode, setTotpCode] = useState<string>('');
  const [showChangePassModal, setShowChangePassModal] = useState<boolean>(false);
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState<boolean>(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState<string>('');

  const handleSavePlayback = () => {
    updateProfile({
      preferences: {
        ...user.preferences,
        defaultQuality: defaultQuality as any,
        autoplayNext,
        autoplayPreviews
      }
    });
    addToast({
      title: 'Playback Preferences Saved',
      description: 'Your cinema playback settings have been synchronized.',
      type: 'success'
    });
  };

  const handleSaveAudio = () => {
    addToast({
      title: 'Audio Settings Updated',
      description: 'Dolby Atmos & spatial audio preferences saved.',
      type: 'success'
    });
  };

  const handleSaveSubtitles = () => {
    updateProfile({
      preferences: {
        ...user.preferences,
        defaultSubtitleLang: defaultSubtitle
      }
    });
    addToast({
      title: 'Subtitle Styles Applied',
      description: 'Your custom subtitle overlay styling is now active.',
      type: 'success'
    });
  };

  const handleSaveNotifications = () => {
    updateProfile({
      preferences: {
        ...user.preferences,
        emailAlerts
      }
    });
    addToast({
      title: 'Notification Settings Saved',
      description: 'Alert delivery channels updated.',
      type: 'success'
    });
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (totpCode.length !== 6) {
      addToast({ title: 'Invalid Code', description: 'Please enter a 6-digit TOTP code.', type: 'error' });
      return;
    }
    setTwoFactorEnabled(true);
    setShow2FAModal(false);
    setTotpCode('');
    addToast({
      title: 'Two-Factor Authentication Enabled',
      description: 'Your account is now protected with neural authenticator 2FA.',
      type: 'success'
    });
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      addToast({ title: 'Weak Password', description: 'Password must be at least 8 characters.', type: 'error' });
      return;
    }
    if (newPassword !== confirmPassword) {
      addToast({ title: 'Mismatch', description: 'New passwords do not match.', type: 'error' });
      return;
    }

    setShowChangePassModal(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    addToast({
      title: 'Password Changed',
      description: 'Your security credentials were updated successfully.',
      type: 'success'
    });
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(user, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aiflix_user_data_${user.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      title: 'Data Export Dispatched',
      description: 'GDPR profile JSON archive downloaded.',
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* Header Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs text-cyan-400 font-bold uppercase tracking-wider">
            <Sliders className="w-4 h-4" /> Neural Platform Settings
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Preferences & Security
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Configure default 4K render quality, spatial audio streams, subtitle stylings, and 2FA credentials.
          </p>
        </div>

        {/* Main Layout Grid (Tabs Sidebar + Settings Content) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            <div className="p-2 rounded-2xl bg-[#0e1224]/90 border border-purple-500/30 space-y-1 shadow-xl">
              {[
                { id: 'playback', label: 'Playback & Video', icon: <Tv className="w-4 h-4" /> },
                { id: 'audio', label: 'Audio & Dubbing', icon: <Volume2 className="w-4 h-4" /> },
                { id: 'subtitles', label: 'Subtitle Customizer', icon: <Subtitles className="w-4 h-4" /> },
                { id: 'security', label: 'Security & 2FA', icon: <ShieldCheck className="w-4 h-4" /> },
                { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as SettingsTab)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-950/80'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-cyan-300' : 'text-purple-400'}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Settings Content Panels */}
          <div className="lg:col-span-3">
            {/* TAB 1: PLAYBACK & VIDEO */}
            {activeTab === 'playback' && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-extrabold text-white">Playback & Video Resolution</h3>
                  <p className="text-xs text-slate-400">Control default stream quality and automatic player behaviors.</p>
                </div>

                <div className="space-y-5">
                  {/* Default Quality Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Default Streaming Quality</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Auto', '1080p', '4K'].map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setDefaultQuality(q)}
                          className={`p-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                            defaultQuality === q
                              ? 'bg-purple-600 text-white border-cyan-400 shadow-md'
                              : 'bg-[#080a14] border-purple-500/20 text-slate-400 hover:text-white'
                          }`}
                        >
                          {q} {q === '4K' && '(Ultra HD)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="space-y-4 pt-2">
                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">Autoplay Next Episode</div>
                        <div className="text-[11px] text-slate-400">Automatically start the next episode in web series.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoplayNext}
                        onChange={(e) => setAutoplayNext(e.target.checked)}
                        className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">Autoplay Video Previews on Hover</div>
                        <div className="text-[11px] text-slate-400">Play animated teasers when hovering movie cards.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoplayPreviews}
                        onChange={(e) => setAutoplayPreviews(e.target.checked)}
                        className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">Hardware GPU Acceleration</div>
                        <div className="text-[11px] text-slate-400">Utilize local WebGL/WebGPU render shaders for zero-latency 60FPS playback.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={hardwareAcceleration}
                        onChange={(e) => setHardwareAcceleration(e.target.checked)}
                        className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <Button size="md" variant="cyan" onClick={handleSavePlayback} className="font-bold">
                    Save Playback Settings
                  </Button>
                </div>
              </div>
            )}

            {/* TAB 2: AUDIO & DUBBING */}
            {activeTab === 'audio' && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-extrabold text-white">Audio & Spatial Acoustics</h3>
                  <p className="text-xs text-slate-400">Configure default voice casting dubs and spatial sound processing.</p>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Default Audio Dub Track</label>
                    <select
                      value={defaultAudioTrack}
                      onChange={(e) => setDefaultAudioTrack(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#080a14] border border-purple-500/30 text-xs sm:text-sm text-white focus:outline-hidden focus:border-cyan-400"
                    >
                      <option value="English [AI Dub]">English (Original Neural Master 5.1)</option>
                      <option value="Japanese">Japanese (Anime Studio Synth)</option>
                      <option value="Spanish">Spanish (LatAm Neural Dub)</option>
                      <option value="German">German (Synthetic Audio)</option>
                      <option value="French">French (Neural Voice)</option>
                    </select>
                  </div>

                  <div className="space-y-4 pt-2">
                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">Dolby Atmos & 3D Spatial Audio</div>
                        <div className="text-[11px] text-slate-400">Binaural directional sound effects for headphones and surround receivers.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={spatialAudio}
                        onChange={(e) => setSpatialAudio(e.target.checked)}
                        className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">AI Dialogue Enhancement</div>
                        <div className="text-[11px] text-slate-400">Boosts clarity of synthetic vocal tracks over background score.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={dialogueEnhance}
                        onChange={(e) => setDialogueEnhance(e.target.checked)}
                        className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <Button size="md" variant="cyan" onClick={handleSaveAudio} className="font-bold">
                    Save Audio Preferences
                  </Button>
                </div>
              </div>
            )}

            {/* TAB 3: SUBTITLE CUSTOMIZER WITH LIVE PREVIEW */}
            {activeTab === 'subtitles' && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-extrabold text-white">Subtitle & Caption Styling</h3>
                  <p className="text-xs text-slate-400">Customize font size, contrast, background opacity, and text colors.</p>
                </div>

                {/* LIVE PREVIEW BOX */}
                <div className="relative aspect-video max-h-56 rounded-2xl overflow-hidden bg-slate-950 border border-purple-500/40 flex items-end justify-center p-6 shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80"
                    alt="Preview Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                  {/* Live Caption Text */}
                  <div
                    className={`relative z-10 px-4 py-1.5 rounded-lg text-center ${subtitleFont} transition-all`}
                    style={{
                      backgroundColor: `rgba(0, 0, 0, ${subtitleBgOpacity / 100})`,
                      color: subtitleColor,
                      fontSize: subtitleSize === 'sm' ? '12px' : subtitleSize === 'md' ? '15px' : subtitleSize === 'lg' ? '19px' : '23px',
                      textShadow: '0 2px 4px rgba(0,0,0,0.8)'
                    }}
                  >
                    [AI Synth Voice]: "Initiating neural warp jump in Sector 7."
                  </div>
                </div>

                {/* Controls Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Font Size */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Font Size</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSubtitleSize(s)}
                          className={`py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                            subtitleSize === s
                              ? 'bg-purple-600 text-white border border-cyan-400 shadow-md'
                              : 'bg-[#080a14] border border-slate-800 text-slate-400'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Color */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Text Color</label>
                    <div className="flex items-center gap-2">
                      {[
                        { color: '#ffffff', name: 'White' },
                        { color: '#00f0ff', name: 'Cyan' },
                        { color: '#fbbf24', name: 'Yellow' },
                        { color: '#a855f7', name: 'Purple' }
                      ].map((c) => (
                        <button
                          key={c.color}
                          type="button"
                          onClick={() => setSubtitleColor(c.color)}
                          className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${
                            subtitleColor === c.color ? 'border-white scale-110 shadow-md' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: c.color }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Background Opacity Slider */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span className="font-bold uppercase tracking-wider">Background Opacity</span>
                      <span className="font-mono text-cyan-400">{subtitleBgOpacity}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={subtitleBgOpacity}
                      onChange={(e) => setSubtitleBgOpacity(parseInt(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <Button size="md" variant="cyan" onClick={handleSaveSubtitles} className="font-bold">
                    Apply Subtitle Styles
                  </Button>
                </div>
              </div>
            )}

            {/* TAB 4: SECURITY & 2FA */}
            {activeTab === 'security' && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-extrabold text-white">Security & Authentication</h3>
                  <p className="text-xs text-slate-400">Manage account credentials, two-factor authentication, and data privacy.</p>
                </div>

                <div className="space-y-4">
                  {/* Change Password Card */}
                  <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-2">
                        <Key className="w-4 h-4 text-purple-400" /> Account Password
                      </div>
                      <div className="text-[11px] text-slate-400">Last rotated 3 weeks ago.</div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => setShowChangePassModal(true)}>
                      Change Password
                    </Button>
                  </div>

                  {/* 2FA Card */}
                  <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-cyan-400" /> Two-Factor Authentication (2FA)
                        {twoFactorEnabled && <Badge variant="green" size="xs">Enabled</Badge>}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {twoFactorEnabled ? 'Secured with TOTP Authenticator app.' : 'Protect your account with mobile authenticator.'}
                      </div>
                    </div>

                    {twoFactorEnabled ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setTwoFactorEnabled(false);
                          addToast({ title: '2FA Disabled', description: 'Two-factor auth has been turned off.', type: 'info' });
                        }}
                      >
                        Disable 2FA
                      </Button>
                    ) : (
                      <Button size="sm" variant="cyan" onClick={() => setShow2FAModal(true)}>
                        Enable 2FA
                      </Button>
                    )}
                  </div>

                  {/* Export GDPR Data */}
                  <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-2">
                        <Download className="w-4 h-4 text-emerald-400" /> Export Personal Profile Data
                      </div>
                      <div className="text-[11px] text-slate-400">Download a complete JSON record of your account, history, and creations.</div>
                    </div>
                    <Button size="sm" variant="outline" onClick={handleExportData}>
                      Download JSON
                    </Button>
                  </div>

                  {/* Delete Account Danger Zone */}
                  <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-rose-400 flex items-center gap-2">
                        <Trash2 className="w-4 h-4" /> Danger Zone: Delete Account
                      </div>
                      <div className="text-[11px] text-slate-400">Permanently delete your profile and purge all GPU creations.</div>
                    </div>
                    <Button size="sm" variant="danger" onClick={() => setShowDeleteAccountModal(true)}>
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: NOTIFICATIONS */}
            {activeTab === 'notifications' && (
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-extrabold text-white">Notification Channels</h3>
                  <p className="text-xs text-slate-400">Choose when and how AIflix sends you alerts and premiere updates.</p>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Email Alerts for AI Premieres</div>
                      <div className="text-[11px] text-slate-400">Get notified when new 4K AI original films and series drop.</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailAlerts}
                      onChange={(e) => setEmailAlerts(e.target.checked)}
                      className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Creator Studio Render Completion Alerts</div>
                      <div className="text-[11px] text-slate-400">Receive instant push notifications when 4K scene rendering finishes.</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={renderCompletionPush}
                      onChange={(e) => setRenderCompletionPush(e.target.checked)}
                      className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Subscription & Billing Updates</div>
                      <div className="text-[11px] text-slate-400">Renewal reminders, invoice receipts, and credit top-up alerts.</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={billingAlerts}
                      onChange={(e) => setBillingAlerts(e.target.checked)}
                      className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
                    />
                  </label>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <Button size="md" variant="cyan" onClick={handleSaveNotifications} className="font-bold">
                    Save Notification Preferences
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL 1: 2FA SETUP */}
      <Modal
        isOpen={show2FAModal}
        onClose={() => setShow2FAModal(false)}
        title="Set Up Two-Factor Authentication"
        maxWidth="md"
      >
        <form onSubmit={handleVerify2FA} className="space-y-4">
          <div className="text-center space-y-3">
            <div className="w-36 h-36 mx-auto p-2 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              {/* Mock QR Code representation */}
              <div className="w-full h-full border-4 border-slate-900 flex flex-col items-center justify-center p-2 text-slate-900 font-mono text-[10px] text-center font-bold">
                <QrCode className="w-20 h-20 text-slate-900" />
                <span>AIFLIX-TOTP-KEY</span>
              </div>
            </div>
            <p className="text-xs text-slate-300">
              Scan this QR code using Google Authenticator, Authy, or 1Password, then enter the 6-digit verification code below.
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">6-Digit Verification Code</label>
            <input
              type="text"
              required
              maxLength={6}
              placeholder="123456"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
              className="w-full text-center tracking-widest text-lg font-mono py-2.5 rounded-xl bg-[#080a14] border border-purple-500/30 text-white focus:outline-hidden focus:border-cyan-400"
            />
          </div>

          <Button type="submit" size="md" variant="cyan" className="w-full justify-center font-bold">
            Verify & Activate 2FA
          </Button>
        </form>
      </Modal>

      {/* MODAL 2: CHANGE PASSWORD */}
      <Modal
        isOpen={showChangePassModal}
        onClose={() => setShowChangePassModal(false)}
        title="Change Password"
        maxWidth="md"
      >
        <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Current Password</label>
            <input
              type="password"
              required
              placeholder="••••••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-mono"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">New Password</label>
            <input
              type="password"
              required
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-mono"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Confirm New Password</label>
            <input
              type="password"
              required
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-mono"
            />
          </div>

          <Button type="submit" size="md" variant="cyan" className="w-full justify-center font-bold">
            Update Password
          </Button>
        </form>
      </Modal>

      {/* MODAL 3: DELETE ACCOUNT DANGER */}
      <Modal
        isOpen={showDeleteAccountModal}
        onClose={() => setShowDeleteAccountModal(false)}
        title="Permanently Delete Account"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
            <span>This action is irreversible. All generated AI films and subscriptions will be deleted.</span>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400">
              Type <strong className="text-white">DELETE</strong> to confirm:
            </label>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-rose-500/40 text-xs text-white focus:outline-hidden focus:border-rose-400 uppercase font-mono"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button size="md" variant="outline" onClick={() => setShowDeleteAccountModal(false)} className="flex-1 justify-center">
              Cancel
            </Button>
            <Button
              size="md"
              variant="danger"
              disabled={deleteConfirmText !== 'DELETE'}
              onClick={() => {
                setShowDeleteAccountModal(false);
                addToast({ title: 'Account Deletion Requested', description: 'Your profile has been queued for purge.', type: 'info' });
              }}
              className="flex-1 justify-center font-bold"
            >
              Permanently Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

