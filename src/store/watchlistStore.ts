import { create } from 'zustand';
import { MediaItem, WatchHistoryItem, DownloadItem } from '../types';

interface WatchlistState {
  myListIds: string[];
  watchHistory: WatchHistoryItem[];
  downloads: DownloadItem[];

  toggleMyList: (mediaId: string) => boolean;
  isInMyList: (mediaId: string) => boolean;
  removeFromMyList: (mediaId: string) => void;

  updateWatchProgress: (mediaId: string, progressSeconds: number, totalSeconds: number, episodeId?: string) => void;
  removeFromHistory: (mediaId: string) => void;
  clearHistory: () => void;
  getMediaHistory: (mediaId: string) => WatchHistoryItem | undefined;

  addDownload: (media: MediaItem, quality?: DownloadItem['quality']) => void;
  removeDownload: (downloadId: string) => void;
  isDownloaded: (mediaId: string) => boolean;
}

const STORAGE_MY_LIST = 'aiflix_watchlist_ids';
const STORAGE_HISTORY = 'aiflix_watch_history';
const STORAGE_DOWNLOADS = 'aiflix_downloads';

const getInitialList = (): string[] => {
  try {
    const saved = localStorage.getItem(STORAGE_MY_LIST);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return ['aif-001', 'aif-002', 'aif-003'];
};

const getInitialHistory = (): WatchHistoryItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_HISTORY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return [
    { mediaId: 'aif-001', progressSeconds: 3420, totalSeconds: 8280, percentage: 41, lastWatchedAt: '2 hours ago' },
    { mediaId: 'aif-002', lastWatchedEpisodeId: 'ep-sm-101', progressSeconds: 1872, totalSeconds: 2880, percentage: 65, lastWatchedAt: 'Yesterday' }
  ];
};

const getInitialDownloads = (): DownloadItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_DOWNLOADS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return [
    {
      id: 'dl_01',
      mediaId: 'aif-001',
      title: 'Chronicles of Neo-Tokyo 2099',
      posterUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
      sizeBytes: 4831838208,
      sizeFormatted: '4.5 GB',
      quality: '4K',
      status: 'completed',
      progress: 100,
      downloadedAt: '2 days ago',
      expiresInDays: 28
    }
  ];
};

export const useWatchlistStore = create<WatchlistState>((set, get) => ({
  myListIds: getInitialList(),
  watchHistory: getInitialHistory(),
  downloads: getInitialDownloads(),

  toggleMyList: (mediaId: string) => {
    const current = get().myListIds;
    const exists = current.includes(mediaId);
    let updated: string[];

    if (exists) {
      updated = current.filter((id) => id !== mediaId);
    } else {
      updated = [mediaId, ...current];
    }

    localStorage.setItem(STORAGE_MY_LIST, JSON.stringify(updated));
    set({ myListIds: updated });
    return !exists;
  },

  isInMyList: (mediaId: string) => {
    return get().myListIds.includes(mediaId);
  },

  removeFromMyList: (mediaId: string) => {
    const updated = get().myListIds.filter((id) => id !== mediaId);
    localStorage.setItem(STORAGE_MY_LIST, JSON.stringify(updated));
    set({ myListIds: updated });
  },

  updateWatchProgress: (mediaId: string, progressSeconds: number, totalSeconds: number, episodeId?: string) => {
    const currentHistory = get().watchHistory;
    const percentage = Math.min(100, Math.round((progressSeconds / totalSeconds) * 100));

    const existingIndex = currentHistory.findIndex((h) => h.mediaId === mediaId);
    const newEntry: WatchHistoryItem = {
      mediaId,
      lastWatchedEpisodeId: episodeId,
      progressSeconds,
      totalSeconds,
      percentage,
      lastWatchedAt: 'Just now'
    };

    let updated: WatchHistoryItem[];
    if (existingIndex >= 0) {
      updated = [...currentHistory];
      updated[existingIndex] = newEntry;
    } else {
      updated = [newEntry, ...currentHistory];
    }

    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(updated));
    set({ watchHistory: updated });
  },

  removeFromHistory: (mediaId: string) => {
    const updated = get().watchHistory.filter((h) => h.mediaId !== mediaId);
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(updated));
    set({ watchHistory: updated });
  },

  clearHistory: () => {
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify([]));
    set({ watchHistory: [] });
  },

  getMediaHistory: (mediaId: string) => {
    return get().watchHistory.find((h) => h.mediaId === mediaId);
  },

  addDownload: (media: MediaItem, quality: DownloadItem['quality'] = '1080p') => {
    const existing = get().downloads.find((d) => d.mediaId === media.id);
    if (existing) return;

    const newDownload: DownloadItem = {
      id: `dl_${Date.now()}`,
      mediaId: media.id,
      title: media.title,
      posterUrl: media.posterUrl,
      sizeBytes: quality === '4K' ? 4500000000 : 1800000000,
      sizeFormatted: quality === '4K' ? '4.2 GB' : '1.8 GB',
      quality,
      status: 'completed',
      progress: 100,
      downloadedAt: 'Just now',
      expiresInDays: 30
    };

    const updated = [newDownload, ...get().downloads];
    localStorage.setItem(STORAGE_DOWNLOADS, JSON.stringify(updated));
    set({ downloads: updated });
  },

  removeDownload: (downloadId: string) => {
    const updated = get().downloads.filter((d) => d.id !== downloadId);
    localStorage.setItem(STORAGE_DOWNLOADS, JSON.stringify(updated));
    set({ downloads: updated });
  },

  isDownloaded: (mediaId: string) => {
    return get().downloads.some((d) => d.mediaId === mediaId && d.status === 'completed');
  }
}));

