import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Bell, 
  Film, 
  Tv, 
  CreditCard, 
  ShieldCheck, 
  CheckCheck, 
  Trash2, 
  Play, 
  SlidersHorizontal,
  Clock
} from 'lucide-react';

interface PlatformNotification {
  id: string;
  category: 'premiere' | 'recommendation' | 'billing' | 'system';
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
    title: 'New Movie Premiere: "Interstellar Odyssey"',
    message: 'Matthew McConaughey and Anne Hathaway star in this space exploration masterpiece. Now streaming in 4K Ultra HD & Dolby Atmos.',
    timestamp: '15 minutes ago',
    isRead: false,
    actionText: 'Watch Movie',
    actionUrl: '/movie/aip-004',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'notif-2',
    category: 'premiere',
    title: 'New Episode Available: "Severance Colony" S1:E2',
    message: 'The mysteries of the subsurface colony deepen in Episode 2. Available now with offline downloads.',
    timestamp: '3 hours ago',
    isRead: false,
    actionText: 'Stream Episode',
    actionUrl: '/series/ser-001',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'notif-3',
    category: 'recommendation',
    title: 'Recommended for You: "Now You See Me: Heist Protocol"',
    message: 'Because you watched Action & Thrillers, we think you\'ll love this illusionist heist thriller.',
    timestamp: '1 day ago',
    isRead: true,
    actionText: 'View Details',
    actionUrl: '/movie/mov-005',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'notif-4',
    category: 'billing',
    title: 'Subscription Successfully Renewed',
    message: 'Your Premium 4K HDR monthly subscription has been renewed. Thank you for streaming with AIPHLIX.',
    timestamp: '3 days ago',
    isRead: true,
    actionText: 'View Account',
    actionUrl: '/profile'
  },
  {
    id: 'notif-5',
    category: 'system',
    title: 'New Smart TV App Available',
    message: 'Download the updated AIPHLIX app on your Samsung, LG, or Apple TV device for enhanced Dolby Vision performance.',
    timestamp: '1 week ago',
    isRead: true,
    actionText: 'Learn More',
    actionUrl: '/settings'
  }
];

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToastStore();

  const [notifications, setNotifications] = useState<PlatformNotification[]>(INITIAL_NOTIFICATIONS);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [unreadOnly, setUnreadOnly] = useState<boolean>(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filterCategory !== 'all' && n.category !== filterCategory) return false;
    if (unreadOnly && n.isRead) return false;
    return true;
  });

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    addToast({
      title: 'All Caught Up',
      description: 'All notifications marked as read.',
      type: 'info'
    });
  };

  const handleDeleteNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
    addToast({
      title: 'Inbox Cleared',
      description: 'All notifications removed.',
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/10 text-cyan-400 border border-white/15">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                Notifications
                {unreadCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-xs font-mono font-bold">
                    {unreadCount} New
                  </span>
                )}
              </h1>
              <p className="text-xs text-slate-400">
                Premieres, episode releases, and subscription updates
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {unreadCount > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleMarkAllAsRead}
                leftIcon={<CheckCheck className="w-4 h-4" />}
              >
                Mark All Read
              </Button>
            )}
            {notifications.length > 0 && (
              <button
                onClick={handleClearAll}
                className="p-2.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                title="Clear All"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: 'All' },
              { id: 'premiere', label: 'Premieres & Episodes' },
              { id: 'recommendation', label: 'Recommendations' },
              { id: 'billing', label: 'Billing' },
              { id: 'system', label: 'System' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  filterCategory === tab.id
                    ? 'bg-white text-slate-950 font-bold shadow-md'
                    : 'bg-[#12141e] text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={unreadOnly}
              onChange={(e) => setUnreadOnly(e.target.checked)}
              className="w-4 h-4 rounded-md accent-cyan-400 cursor-pointer"
            />
            <span>Unread Only</span>
          </label>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <EmptyState
            icon={<Bell className="w-12 h-12 text-slate-400" />}
            title="No Notifications"
            description="You're all caught up! New premieres, episode alerts, and updates will appear here."
            className="py-20"
          />
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => {
                  handleMarkAsRead(notif.id);
                  if (notif.actionUrl) navigate(notif.actionUrl);
                }}
                className={`group p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  !notif.isRead
                    ? 'bg-[#12141e] border-cyan-400/30 shadow-lg'
                    : 'bg-[#090a0f] border-white/5 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {notif.thumbnailUrl ? (
                    <img
                      src={notif.thumbnailUrl}
                      alt={notif.title}
                      className="w-16 h-12 rounded-xl object-cover shrink-0 border border-white/10"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 shrink-0">
                      {notif.category === 'billing' ? <CreditCard className="w-5 h-5" /> : <Film className="w-5 h-5" />}
                    </div>
                  )}

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {!notif.isRead && (
                        <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                      )}
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {notif.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {notif.message}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                      <Clock className="w-3 h-3" />
                      <span>{notif.timestamp}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  {notif.actionText && (
                    <Button
                      size="xs"
                      variant="primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMarkAsRead(notif.id);
                        if (notif.actionUrl) navigate(notif.actionUrl);
                      }}
                    >
                      {notif.actionText}
                    </Button>
                  )}
                  <button
                    onClick={(e) => handleDeleteNotification(notif.id, e)}
                    className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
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
