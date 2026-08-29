import { create } from 'zustand';
import { 
  MediaItem, 
  ModerationItem, 
  SupportTicket, 
  CreatorPayout, 
  FeatureFlag, 
  AdminNotification 
} from '../types';
import { 
  MOCK_MEDIA_ITEMS, 
  MOCK_MODERATION_QUEUE, 
  MOCK_SUPPORT_TICKETS, 
  MOCK_PAYOUTS, 
  MOCK_FEATURE_FLAGS 
} from '../data/mockData';

interface AdminState {
  mediaItems: MediaItem[];
  moderationQueue: ModerationItem[];
  supportTickets: SupportTicket[];
  payouts: CreatorPayout[];
  featureFlags: FeatureFlag[];
  notifications: AdminNotification[];

  updateMediaStatus: (id: string, status: MediaItem['status']) => void;
  deleteMedia: (id: string) => void;

  resolveModeration: (id: string, action: 'resolved' | 'dismissed') => void;

  replySupportTicket: (ticketId: string, replyContent: string) => void;
  updateTicketStatus: (ticketId: string, status: SupportTicket['status']) => void;

  updatePayoutStatus: (payoutId: string, status: CreatorPayout['status']) => void;

  toggleFeatureFlag: (flagId: string) => void;

  sendBroadcastNotification: (title: string, message: string, targetAudience: AdminNotification['targetAudience'], type?: AdminNotification['type']) => void;
}

const STORAGE_MEDIA_KEY = 'aiflix_admin_media';
const STORAGE_FLAGS_KEY = 'aiflix_admin_flags';

const getInitialMedia = (): MediaItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_MEDIA_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return MOCK_MEDIA_ITEMS;
};

const getInitialFlags = (): FeatureFlag[] => {
  try {
    const saved = localStorage.getItem(STORAGE_FLAGS_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return MOCK_FEATURE_FLAGS;
};

export const useAdminStore = create<AdminState>((set, get) => ({
  mediaItems: getInitialMedia(),
  moderationQueue: MOCK_MODERATION_QUEUE,
  supportTickets: MOCK_SUPPORT_TICKETS,
  payouts: MOCK_PAYOUTS,
  featureFlags: getInitialFlags(),
  notifications: [
    {
      id: 'notif_01',
      title: 'Welcome to AIflix 4K Platform',
      message: 'Explore next-generation AI cinema synthesized with 4K diffusion.',
      targetAudience: 'all',
      type: 'promo',
      timestamp: '1 hour ago',
      read: false
    }
  ],

  updateMediaStatus: (id, status) => {
    const updated = get().mediaItems.map((m) => (m.id === id ? { ...m, status } : m));
    localStorage.setItem(STORAGE_MEDIA_KEY, JSON.stringify(updated));
    set({ mediaItems: updated });
  },

  deleteMedia: (id) => {
    const updated = get().mediaItems.filter((m) => m.id !== id);
    localStorage.setItem(STORAGE_MEDIA_KEY, JSON.stringify(updated));
    set({ mediaItems: updated });
  },

  resolveModeration: (id, action) => {
    const updated = get().moderationQueue.map((m) => (m.id === id ? { ...m, status: action } : m));
    set({ moderationQueue: updated });
  },

  replySupportTicket: (ticketId, replyContent) => {
    const updated = get().supportTickets.map((t) => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: 'in_progress' as const,
          messages: [
            ...t.messages,
            {
              id: `msg_${Date.now()}`,
              sender: 'support_agent' as const,
              senderName: 'AIflix Support Agent',
              content: replyContent,
              timestamp: 'Just now'
            }
          ]
        };
      }
      return t;
    });
    set({ supportTickets: updated });
  },

  updateTicketStatus: (ticketId, status) => {
    const updated = get().supportTickets.map((t) => (t.id === ticketId ? { ...t, status } : t));
    set({ supportTickets: updated });
  },

  updatePayoutStatus: (payoutId, status) => {
    const updated = get().payouts.map((p) => (p.id === payoutId ? { ...p, status } : p));
    set({ payouts: updated });
  },

  toggleFeatureFlag: (flagId) => {
    const updated = get().featureFlags.map((f) => (f.id === flagId ? { ...f, enabled: !f.enabled } : f));
    localStorage.setItem(STORAGE_FLAGS_KEY, JSON.stringify(updated));
    set({ featureFlags: updated });
  },

  sendBroadcastNotification: (title, message, targetAudience, type = 'system') => {
    const newNotif: AdminNotification = {
      id: `notif_${Date.now()}`,
      title,
      message,
      targetAudience,
      type,
      timestamp: 'Just now',
      read: false
    };
    set({ notifications: [newNotif, ...get().notifications] });
  }
}));

