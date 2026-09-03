export type ContentFormat = 'movie' | 'series';

export type AspectRatio = '16:9' | '2.39:1';

export type Resolution = '720p' | '1080p' | '4K UHD';

export type ContentRating = 'G' | 'PG' | 'PG-13' | 'R' | 'TV-14' | 'TV-MA';

export interface ProfileAccount {
  id: string;
  name: string;
  avatar: string;
  isKids: boolean;
  language: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  subscriptionPlan: 'Basic with Ads' | 'Standard Full HD' | 'Premium 4K HDR';
  planStatus: 'active' | 'expiring' | 'canceled';
  joinedDate: string;
  activeProfileId: string;
  profiles: ProfileAccount[];
  preferences: {
    autoplayNext: boolean;
    autoplayPreviews: boolean;
    defaultQuality: 'Auto' | '1080p' | '4K';
    defaultSubtitleLang: string;
    emailAlerts: boolean;
  };
}

export interface CastMember {
  name: string;
  character: string;
  avatarUrl: string;
  isDirector?: boolean;
}

export interface Episode {
  id: string;
  seasonNumber: number;
  episodeNumber: number;
  title: string;
  description: string;
  duration: string;
  durationSeconds: number;
  thumbnailUrl: string;
  videoUrl: string;
  progressPercent?: number;
}

export interface Season {
  seasonNumber: number;
  title: string;
  episodes: Episode[];
}

export interface MediaItem {
  id: string;
  title: string;
  type: ContentFormat;
  description: string;
  logline: string;
  genre: string[];
  tags: string[];
  releaseYear: number;
  contentRating: ContentRating;
  duration?: string;
  matchPercentage: number;
  ratingScore: number;
  totalRatingsCount: number;
  backdropUrl: string;
  landscapePosterUrl: string;
  posterUrl?: string;
  videoUrl: string;
  trailerUrl: string;
  director: string;
  studio: string;
  audioFormats: string[];
  videoFormats: string[];
  aspectRatio: AspectRatio;
  isTrending?: boolean;
  isFeatured?: boolean;
  isOriginal?: boolean;
  seasons?: Season[];
  cast: CastMember[];
  views: number;
  likes: number;
}

export interface WatchHistoryItem {
  mediaId: string;
  lastWatchedEpisodeId?: string;
  progressSeconds: number;
  totalSeconds: number;
  percentage: number;
  lastWatchedAt: string;
}

export interface DownloadItem {
  id: string;
  mediaId: string;
  title: string;
  posterUrl: string;
  landscapePosterUrl?: string;
  sizeBytes: number;
  sizeFormatted: string;
  quality: Resolution;
  status: 'downloading' | 'completed' | 'paused';
  progress: number;
  downloadedAt: string;
  expiresInDays: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'release' | 'recommendation' | 'account';
  timestamp: string;
  read: boolean;
}
