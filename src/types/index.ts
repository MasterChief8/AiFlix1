export type UserRole = 'viewer' | 'creator' | 'admin' | 'superadmin';

export type ContentFormat = 'movie' | 'series' | 'short';

export type AspectRatio = '16:9' | '9:16' | '2.39:1';

export type ProjectStatus = 'draft' | 'generating' | 'ready' | 'in_review' | 'published' | 'rejected';

export type Resolution = '720p' | '1080p' | '4K' | '8K AI-Upscaled';

export type AudioLanguage = 'English [AI Dub]' | 'Japanese' | 'Spanish' | 'French' | 'German' | 'Hindi';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  subscriptionPlan: 'Free Trial' | 'Standard AI' | 'Creator Pro' | 'Ultra Cinema 4K' | 'Neural Free' | 'Neural Pro' | 'Studio Director' | 'Quantum Enterprise';
  planStatus: 'active' | 'expiring' | 'canceled';
  aiCredits: number;
  maxCredits: number;
  joinedDate: string;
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
  role: string;
  avatarUrl: string;
  isAiGenerated: boolean;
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
  ageRating: 'G' | 'PG-13' | 'TV-MA' | 'NC-17';
  duration?: string;
  matchPercentage: number;
  ratingScore: number;
  totalRatingsCount: number;
  posterUrl: string;
  backdropUrl: string;
  videoUrl: string;
  trailerUrl: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  aspectRatio: AspectRatio;
  isTrending?: boolean;
  isFeatured?: boolean;
  isAiOriginal?: boolean;
  seasons?: Season[];
  cast: CastMember[];
  aiModelUsed: string;
  views: number;
  likes: number;
  status: 'draft' | 'pending' | 'published' | 'rejected';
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
  sizeBytes: number;
  sizeFormatted: string;
  quality: Resolution;
  status: 'downloading' | 'completed' | 'paused';
  progress: number;
  downloadedAt: string;
  expiresInDays: number;
}

export interface SceneCard {
  id: string;
  sceneNumber: number;
  title: string;
  prompt: string;
  imageUrl: string;
  durationSeconds: number;
  cameraMovement: 'Static Pan' | 'FPV Drone' | 'Orbital Track' | 'Slow Push-in' | 'Hyper-lapse';
  lighting: 'Neon Noir' | 'Golden Hour' | 'Cyberpunk Rain' | 'Studio High-Key';
  status: 'draft' | 'rendered' | 'failed';
}

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  traits: string[];
  voiceModel: string;
  consistencyToken: string;
}

export interface CreatorProject {
  id: string;
  title: string;
  description: string;
  genre: string;
  language: string;
  aspectRatio: AspectRatio;
  durationTarget: string;
  contentType: 'Movie' | 'Web Series' | 'Short Film' | 'Trailer';
  status: ProjectStatus;
  progress: number;
  aiPrompt: string;
  visualStyle: 'Cyberpunk' | 'Cinematic Photoreal' | 'Anime/Cell-shaded' | 'Surreal 3D' | 'Vintage 35mm';
  tone: 'Dark & Gripping' | 'Adrenaline Action' | 'Philosophical' | 'Eerie Horror' | 'Heartfelt Drama';
  generatedScript?: string;
  scenes: SceneCard[];
  characters: CharacterProfile[];
  selectedVoice: string;
  selectedMusicId: string;
  videoPreviewUrl?: string;
  posters: string[];
  selectedPosterUrl?: string;
  createdAt: string;
  updatedAt: string;
  views?: number;
  earnings?: number;
}

export interface ModerationItem {
  id: string;
  mediaId: string;
  contentTitle: string;
  creatorName: string;
  contentType: ContentFormat;
  flagReason: string;
  aiConfidenceScore: number;
  severity: 'low' | 'medium' | 'critical';
  status: 'pending' | 'resolved' | 'dismissed';
  flaggedAt: string;
  snippetUrl: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: UserRole;
  subject: string;
  category: 'Billing' | 'Playback Error' | 'Creator Payout' | 'AI Generation Bug' | 'Account Access';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
  messages: {
    id: string;
    sender: 'user' | 'support_agent';
    senderName: string;
    content: string;
    timestamp: string;
  }[];
}

export interface CreatorPayout {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorEmail: string;
  earningsUSD: number;
  totalViews: number;
  watchMinutes: number;
  payoutMethod: 'Stripe Direct' | 'Crypto (USDC)' | 'PayPal' | 'Wire Transfer';
  status: 'pending_approval' | 'processing' | 'paid';
  period: string;
}

export interface FeatureFlag {
  id: string;
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  targetGroup: 'all' | 'creators_only' | 'ultra_tier' | 'internal_staff';
}

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  targetAudience: 'all' | 'creators' | 'viewers' | 'admins';
  type: 'system' | 'promo' | 'security' | 'creator';
  timestamp: string;
  read: boolean;
}

export interface AiProvider {
  id: string;
  name: string;
  category: 'Video Diffusion' | 'Voice Cloning' | 'Music & Score' | 'Upscaling & Mastering';
  modelName: string;
  status: 'operational' | 'degraded' | 'maintenance';
  quotaUsedPercentage: number;
  latencyMs: number;
  costEstimateUSD: number;
}

export interface AiJob {
  id: string;
  projectId: string;
  projectTitle: string;
  jobType: 'Video Diffusion 4K' | 'ElevenLabs Stem Dub' | 'Suno Soundtrack' | 'Topaz Upscale';
  provider: string;
  gpuCluster: string;
  status: 'queued' | 'running' | 'completed' | 'failed';
  progress: number;
  startedAt: string;
  estimatedTimeRemaining: string;
}

export interface SecurityAuditLog {
  id: string;
  actor: string;
  actorRole: string;
  action: string;
  resource: string;
  ipAddress: string;
  timestamp: string;
  status: 'SUCCESS' | 'WARNING' | 'BLOCKED';
}

