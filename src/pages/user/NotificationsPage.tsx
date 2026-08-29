import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Bell, 
  Sparkles, 
  Film, 
  Zap, 
  CreditCard, 
  ShieldCheck, 
  CheckCheck, 
  Trash2, 
  Check, 
  ArrowRight, 
  Filter, 
  Eye, 
  Play, 
  SlidersHorizontal,
  Clock
} from 'lucide-react';

interface PlatformNotification {
  id: string;
  category: 'premiere' | 'render' | 'billing' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionText?: string;
  actionUrl?: string;
  thumbnailUrl?: string;
}

const INITIAL_NOTIFICATIONS: PlatformNotification[] = [
  {
    id: 'notif-1',
    category: 'premiere',
    title: 'New AI Premiere: "Quantum Horizon: Singularity"',
    message: 'Directed with OpenAI Sora 4K Ultra and Suno 5.1 Neural Audio. The deep-space saga is now streaming in 4K HDR.',
    timestamp: '15 minutes ago',
    isRead: false,
    actionText: 'Watch Movie Now',
    actionUrl: '/movie/aif-003',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'notif-2',
    category: 'render',
    title: 'AI Studio Render Completed (4K 60FPS)',
    message: 'Your project "Neo-Kyoto Chase Sequence" finished rendering in cluster node Alpha-9. 120 GPU credits consumed.',
    timestamp: '2 hours ago',
    isRead: false,
    actionText: 'Open in Studio',
    actionUrl: '/creator',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'notif-3',
    category: 'premiere',
    title: 'Web Series Episode Released: Cyberpunk Noir S1:E3',
    message: 'Episode 3 "Quantum Resonance" is now available for offline download and 4K streaming.',
    timestamp: '5 hours ago',
    isRead: false,
    actionText: 'Stream Episode',
    actionUrl: '/series/aif-002',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'notif-4',
    category: 'billing',
    title: 'Monthly Render Credits Refreshed',
    message: '1,000 Neural Pro creation credits have been added to your balance for the new cycle.',
    timestamp: '1 day ago',
    isRead: true,
    actionText: 'View Balance',
    actionUrl: '/profile'
  },
  {
    id: 'notif-5',
    category: 'system',
    title: 'New Diffusion Model Available: Flux.1 Ultra',
    message: 'Flux.1 Ultra is now integrated into your script-to-video workflow with 4K prompt adherence.',
    timestamp: '2 days ago',
    isRead: true,
    actionText: 'Explore Models',
    actionUrl: '/creator'
  },
  {
    id: 'notif-6',
    category: 'billing',
    title: 'Invoice Receipt #INV-2026-08',
    message: 'Your monthly subscription to Neural Pro ($14.99) was processed successfully.',
    timestamp: '3 days ago',
    isRead: true,
    actionText: 'Download Invoice',
    actionUrl: '/pricing'
  }
];

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToastStore();

  const [notifications, setNotifications] = useState<PlatformNotification[]>(INITIAL_NOTIFICATIONS);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'premiere' | 'render' | 'billing'>('all');

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = notifications.filter((n) => {
    if (selectedFilter === 'unread') return !n.isRead;
    if (selectedFilter === 'all') return true;
    return n.category === selectedFilter;
  });

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    addToast({
      title: 'All Marked as Read',
      description: 'Your notification inbox has been cleared.',
      type: 'info'
    });
  };

  const handleClearAll = () => {
    setNotifications([]);
    addToast({
      title: 'Notifications Cleared',
      description: 'All alerts have been dismissed.',
      type: 'info'
    });
  };

  const handleToggleRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const handleDeleteNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    addToast({
      title: 'Notification Dismissed',
      description: 'The item has been removed from your feed.',
      type: 'info'
    });
  };

  const getCategoryBadge = (category: PlatformNotification['category']) => {
    switch (category) {
      case 'premiere':
        return <Badge variant="cyan" size="xs"><Sparkles className="w-2.5 h-2.5 mr-1" /> Premiere</Badge>;
      case 'render':
        return <Badge variant="purple" size="xs"><Zap className="w-2.5 h-2.5 mr-1" /> Render Complete</Badge>;
      case 'billing':
        return <Badge variant="green" size="xs"><CreditCard className="w-2.5 h-2.5 mr-1" /> Billing</Badge>;
      case 'system':
        return <Badge variant="solid-dark" size="xs"><ShieldCheck className="w-2.5 h-2.5 mr-1" /> System</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & BULK ACTIONS */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-purple-950/80 border border-purple-500/30 text-cyan-400">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2">
                  Notifications
                  {unreadCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-xs font-mono font-extrabold">
                      {unreadCount} New
                    </span>
                  )}
                </h1>
                <p className="text-xs text-slate-400">
                  AI film premieres, studio render completions, and credit updates
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {unreadCount > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleMarkAllAsRead}
                leftIcon={<CheckCheck className="w-4 h-4 text-cyan-400" />}
                className="flex-1 sm:flex-initial justify-center"
              >
                Mark All Read
              </Button>
            )}

            {notifications.length > 0 && (
              <Button
                size="sm"
                variant="ghost"
                onClick={handleClearAll}
                leftIcon={<Trash2 className="w-4 h-4 text-slate-400 hover:text-rose-400" />}
                className="flex-1 sm:flex-initial justify-center text-slate-400 hover:text-rose-400"
              >
                Clear All
              </Button>
            )}

            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate('/settings')}
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              className="flex-1 sm:flex-initial justify-center"
            >
              Alert Settings
            </Button>
          </div>
        </div>

        {/* 2. CATEGORY FILTER TABS */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {[
            { id: 'all', label: 'All Alerts', count: notifications.length },
            { id: 'unread', label: 'Unread Only', count: unreadCount },
            { id: 'premiere', label: 'Premieres & Releases' },
            { id: 'render', label: 'Studio Renders' },
            { id: 'billing', label: 'Billing & Credits' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                selectedFilter === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-950/80'
                  : 'bg-[#0e1224]/80 text-slate-400 hover:text-white border border-purple-500/20'
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                  selectedFilter === tab.id ? 'bg-black/40 text-cyan-300' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* 3. NOTIFICATION LIST FEED */}
        {filteredNotifications.length === 0 ? (
          <div className="py-16 bg-[#0e1224]/50 rounded-3xl border border-purple-500/20">
            <EmptyState
              icon={<Bell className="w-12 h-12 text-purple-400" />}
              title="No Notifications Found"
              description={
                selectedFilter === 'unread'
                  ? 'You have caught up with all AI premieres and studio render alerts!'
                  : 'Your notification feed is completely clear.'
              }
              actionText="Browse AI Movies"
              onAction={() => navigate('/movies')}
            />
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  if (n.actionUrl) navigate(n.actionUrl);
                }}
                className={`group relative p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  !n.isRead
                    ? 'bg-gradient-to-r from-[#141830] via-[#0e1224] to-[#0e1224] border-cyan-400/50 shadow-lg shadow-cyan-950/40'
                    : 'bg-[#0e1224]/80 hover:bg-[#12162c] border-purple-500/20 hover:border-purple-500/50'
                }`}
              >
                {/* Left Content Area */}
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0 flex-1">
                  {/* Unread Glow Indicator / Thumbnail */}
                  {n.thumbnailUrl ? (
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-purple-500/30">
                      <img src={n.thumbnailUrl} alt={n.title} className="w-full h-full object-cover" />
                      {!n.isRead && (
                        <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
                      )}
                    </div>
                  ) : (
                    <div className="relative p-3 rounded-xl bg-purple-950/60 border border-purple-500/30 text-cyan-400 shrink-0">
                      <Bell className="w-5 h-5" />
                      {!n.isRead && (
                        <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
                      )}
                    </div>
                  )}

                  {/* Message Content */}
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {getCategoryBadge(n.category)}
                      <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {n.timestamp}
                      </span>
                    </div>

                    <h4 className={`text-sm sm:text-base font-extrabold truncate ${
                      !n.isRead ? 'text-white' : 'text-slate-200'
                    }`}>
                      {n.title}
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {n.message}
                    </p>
                  </div>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {n.actionText && (
                    <Button
                      size="xs"
                      variant={!n.isRead ? 'cyan' : 'outline'}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (n.actionUrl) navigate(n.actionUrl);
                      }}
                      className="font-bold shadow-md"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      {n.actionText}
                    </Button>
                  )}

                  <button
                    onClick={(e) => handleToggleRead(n.id, e)}
                    className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    title={n.isRead ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    <Check className={`w-4 h-4 ${!n.isRead ? 'text-cyan-400' : 'text-slate-500'}`} />
                  </button>

                  <button
                    onClick={(e) => handleDeleteNotification(n.id, e)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                    title="Dismiss Notification"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

