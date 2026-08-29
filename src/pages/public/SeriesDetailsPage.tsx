import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { ContentRail } from '../../components/streaming/ContentRail';
import { EmptyState } from '../../components/common/EmptyState';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { 
  Play, 
  Plus, 
  Check, 
  Share2, 
  Download, 
  Sparkles, 
  Star, 
  Tv, 
  Cpu, 
  Users, 
  Layers, 
  Clapperboard, 
  Volume2, 
  VolumeX, 
  ArrowLeft,
  CheckCircle2,
  Film,
  Clock,
  ChevronDown
} from 'lucide-react';

export const SeriesDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isInMyList, toggleMyList, addDownload } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'episodes' | 'overview' | 'ai_telemetry' | 'cast' | 'reviews'>('episodes');
  const [selectedSeasonNumber, setSelectedSeasonNumber] = useState<number>(1);
  const [showTrailerModal, setShowTrailerModal] = useState<boolean>(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  // Find the series item
  const series = useMemo(() => {
    return MOCK_MEDIA_ITEMS.find((m) => m.id === id) || MOCK_MEDIA_ITEMS.find((m) => m.type === 'series') || MOCK_MEDIA_ITEMS[1];
  }, [id]);

  const inList = isInMyList(series.id);

  // Seasons and current season episodes
  const seasons = series.seasons || [
    {
      seasonNumber: 1,
      title: 'Season 1: Genesis',
      episodes: [
        {
          id: `${series.id}-ep-1`,
          seasonNumber: 1,
          episodeNumber: 1,
          title: 'Pilot: The Neural Awakening',
          description: 'A rogue cyber operative discovers an encrypted transmission broadcasting from a derelict orbital quantum node.',
          duration: '32m',
          durationSeconds: 1920,
          thumbnailUrl: series.posterUrl,
          videoUrl: series.videoUrl,
          progressPercent: 85
        },
        {
          id: `${series.id}-ep-2`,
          seasonNumber: 1,
          episodeNumber: 2,
          title: 'Sector 9 Infiltration',
          description: 'The crew breaches the sub-level mainframe of Neo-Yokohama only to find the defense grid has achieved consciousness.',
          duration: '28m',
          durationSeconds: 1680,
          thumbnailUrl: series.backdropUrl,
          videoUrl: series.videoUrl
        },
        {
          id: `${series.id}-ep-3`,
          seasonNumber: 1,
          episodeNumber: 3,
          title: 'Quantum Resonance',
          description: 'A deep-space frequency synchronizes with the team’s neural implants, revealing an ancient celestial map.',
          duration: '35m',
          durationSeconds: 2100,
          thumbnailUrl: series.posterUrl,
          videoUrl: series.videoUrl
        }
      ]
    }
  ];

  const currentSeason = seasons.find((s) => s.seasonNumber === selectedSeasonNumber) || seasons[0];
  const episodes = currentSeason.episodes || [];
  const totalEpisodesCount = seasons.reduce((acc, s) => acc + (s.episodes?.length || 0), 0);

  // Related series
  const relatedSeries = useMemo(() => {
    return MOCK_MEDIA_ITEMS.filter(
      (m) => m.id !== series.id && (m.genre.some((g) => series.genre.includes(g)) || m.type === 'series')
    ).slice(0, 10);
  }, [series]);

  const handleToggleList = () => {
    const added = toggleMyList(series.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${series.title}" has been updated in your list.`,
      type: 'info'
    });
  };

  const handleDownload = () => {
    addDownload(series);
    addToast({
      title: 'Download Started',
      description: `"${series.title}" (Season ${selectedSeasonNumber}) is now downloading for offline viewing.`,
      type: 'success'
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast({
        title: 'Link Copied',
        description: 'Series URL copied to your clipboard.',
        type: 'info'
      });
    }
  };

  const handleRateSeries = (rating: number) => {
    setUserRating(rating);
    addToast({
      title: 'Rating Submitted',
      description: `You rated "${series.title}" ${rating} stars!`,
      type: 'success'
    });
  };

  if (!series) {
    return (
      <div className="min-h-screen bg-[#07080e] pt-32 pb-24 text-slate-100 max-w-7xl mx-auto px-4">
        <EmptyState
          icon={<Tv className="w-12 h-12 text-purple-400" />}
          title="Series Not Found"
          description="The AI web series you requested does not exist in our generative archives."
          actionText="Browse Series"
          onAction={() => navigate('/series')}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07080e] pb-28 text-slate-100 overflow-x-hidden">
      {/* 1. TOP CINEMATIC BACKDROP HERO */}
      <div className="relative w-full min-h-[580px] sm:min-h-[660px] md:h-[84vh] max-h-[860px] overflow-hidden flex flex-col justify-end">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={series.backdropUrl}
            alt={series.title}
            className="w-full h-full object-cover object-center transform scale-105"
          />
          {/* Cinema multi-gradient vignette overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080e] via-[#07080e]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080e]/95 via-[#07080e]/50 to-transparent" />
        </div>

        {/* Hero Content Container with Safe Top Clearance */}
        <div className="relative max-w-[1800px] mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 pt-28 sm:pt-36 pb-16 sm:pb-20 z-10 space-y-3 sm:space-y-4">
          {/* Back Button in natural flow */}
          <div className="pb-1">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-purple-500/30 text-xs font-semibold text-slate-300 hover:text-white hover:border-cyan-400 hover:scale-105 transition-all cursor-pointer shadow-lg select-none"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-400" /> Back to Catalog
            </button>
          </div>

          {/* Metadata Badges Row */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {series.isAiOriginal && (
              <Badge variant="cyan" size="xs">
                <Sparkles className="w-2.5 h-2.5 mr-1" /> AI Original Series
              </Badge>
            )}
            <Badge variant="purple" size="xs">
              <Layers className="w-2.5 h-2.5 mr-1" /> {seasons.length} Season{seasons.length > 1 ? 's' : ''}
            </Badge>
            <Badge variant="green" size="xs">
              {series.matchPercentage}% Match
            </Badge>
            <Badge variant="solid-dark" size="xs">
              {series.ageRating}
            </Badge>
            <span className="text-xs font-mono text-slate-300 font-semibold">{totalEpisodesCount || 10} Episodes</span>
            <span className="text-xs font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded-md border border-cyan-500/30">
              4K Ultra HD
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight font-display drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
            {series.title}
          </h1>

          {/* Logline */}
          <p className="text-xs sm:text-sm font-medium text-cyan-300/90 italic max-w-2xl">
            "{series.logline}"
          </p>

          {/* Synopsis Short */}
          <p className="text-xs sm:text-sm md:text-base text-slate-200 line-clamp-3 leading-relaxed max-w-2xl font-normal drop-shadow-md">
            {series.description}
          </p>

          {/* Primary Action Buttons Cluster */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <Button
              size="md"
              variant="cyan"
              onClick={() => navigate(`/watch/${series.id}?ep=${episodes[0]?.id || 'ep-1'}`)}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="font-bold shadow-xl shadow-cyan-950/80"
            >
              Watch S{selectedSeasonNumber}:E1
            </Button>

            <Button
              size="md"
              variant="outline"
              onClick={() => setShowTrailerModal(true)}
              leftIcon={<Clapperboard className="w-4 h-4 text-purple-400" />}
            >
              Watch Trailer
            </Button>

            <Button
              size="md"
              variant="outline"
              onClick={handleToggleList}
              leftIcon={inList ? <Check className="w-4 h-4 text-cyan-400" /> : <Plus className="w-4 h-4" />}
            >
              {inList ? 'In My List' : 'Add to List'}
            </Button>

            <button
              onClick={handleDownload}
              className="p-2.5 rounded-xl bg-slate-900/80 border border-purple-500/30 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-all cursor-pointer shadow-md"
              title="Download Season"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-slate-900/80 border border-purple-500/30 text-slate-300 hover:text-purple-400 hover:border-purple-400 transition-all cursor-pointer shadow-md"
              title="Share Series"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mute sound toggle */}
        <div className="absolute right-4 sm:right-8 md:right-12 lg:right-16 bottom-12 z-20">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-purple-500/30 text-white hover:border-cyan-400 transition-all cursor-pointer shadow-lg"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>
        </div>
      </div>

      {/* 2. TABBED METADATA & EPISODES SECTION */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8 mt-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-purple-500/20 pb-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('episodes')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'episodes'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white bg-[#0e1224]'
            }`}
          >
            <Tv className="w-4 h-4" /> Episodes & Seasons
          </button>

          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'overview'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white bg-[#0e1224]'
            }`}
          >
            <Film className="w-4 h-4" /> Overview & Lore
          </button>

          <button
            onClick={() => setActiveTab('ai_telemetry')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'ai_telemetry'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white bg-[#0e1224]'
            }`}
          >
            <Cpu className="w-4 h-4" /> AI Generation Telemetry
          </button>

          <button
            onClick={() => setActiveTab('cast')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'cast'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white bg-[#0e1224]'
            }`}
          >
            <Users className="w-4 h-4" /> Synthetic Cast & Voices
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'reviews'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-950'
                : 'text-slate-400 hover:text-white bg-[#0e1224]'
            }`}
          >
            <Star className="w-4 h-4" /> Reviews ({series.ratingScore}/5)
          </button>
        </div>

        {/* TAB 1: EPISODES & SEASONS LIST */}
        {activeTab === 'episodes' && (
          <div className="space-y-6">
            {/* Season Selector Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0e1224]/90 border border-purple-500/20 shadow-md">
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Select Season:</span>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {seasons.map((s) => (
                    <button
                      key={s.seasonNumber}
                      onClick={() => setSelectedSeasonNumber(s.seasonNumber)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSeasonNumber === s.seasonNumber
                          ? 'bg-purple-600 text-white shadow-md'
                          : 'bg-[#080a14] border border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      Season {s.seasonNumber}
                    </button>
                  ))}
                </div>
              </div>

              <span className="text-xs text-cyan-400 font-mono font-semibold">
                {episodes.length} Episodes in {currentSeason.title || `Season ${selectedSeasonNumber}`}
              </span>
            </div>

            {/* Episode Cards Grid / List */}
            <div className="space-y-3">
              {episodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => navigate(`/watch/${series.id}?ep=${ep.id}`)}
                  className="group relative p-3 sm:p-4 rounded-2xl bg-[#0e1224]/80 hover:bg-[#121730] border border-purple-500/20 hover:border-cyan-400 transition-all duration-300 cursor-pointer shadow-md flex flex-col sm:flex-row items-start sm:items-center gap-4"
                >
                  {/* Thumbnail with Play Hover */}
                  <div className="relative w-full sm:w-52 aspect-video rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-slate-800">
                    <img
                      src={ep.thumbnailUrl || series.backdropUrl}
                      alt={ep.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="p-2.5 rounded-full bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-950 transform scale-90 group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                    </div>
                    {/* Duration badge */}
                    <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-black/80 text-[10px] font-mono text-white font-semibold">
                      {ep.duration}
                    </div>

                    {/* Progress Bar (if watched) */}
                    {ep.progressPercent && (
                      <div className="absolute bottom-0 inset-x-0 h-1 bg-slate-800">
                        <div
                          className="h-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]"
                          style={{ width: `${ep.progressPercent}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Episode Info */}
                  <div className="flex-1 space-y-1 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                        {ep.episodeNumber}. {ep.title}
                      </h4>
                      <span className="text-xs text-slate-500 font-mono shrink-0">{ep.duration}</span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {ep.description}
                    </p>

                    {ep.progressPercent && (
                      <div className="text-[11px] text-cyan-400 font-semibold pt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                        <span>Resume at {Math.round((ep.durationSeconds || 1800) * (ep.progressPercent / 100) / 60)} min</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: OVERVIEW & LORE */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Full Description */}
              <div className="p-6 rounded-3xl bg-[#0e1224]/80 border border-purple-500/20 shadow-xl space-y-3">
                <h3 className="text-base font-extrabold text-white font-display">Universe Narrative & Sagas</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {series.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {series.genre.map((g) => (
                    <span key={g} className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs text-purple-300 font-semibold">
                      {g}
                    </span>
                  ))}
                  {series.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Release Year</div>
                  <div className="text-sm font-bold text-white font-mono">{series.releaseYear}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Seasons</div>
                  <div className="text-sm font-bold text-white font-mono">{seasons.length}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Rating Score</div>
                  <div className="text-sm font-bold text-amber-400 flex items-center gap-1 font-mono">
                    <Star className="w-3.5 h-3.5 fill-current" /> {series.ratingScore} / 5.0
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Total Streams</div>
                  <div className="text-sm font-bold text-cyan-400 font-mono">{(series.views || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Creator Studio Profile Card */}
            <div className="space-y-4">
              <div className="p-6 rounded-3xl bg-[#0e1224]/90 border border-purple-500/25 shadow-xl space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={series.creatorAvatar}
                    alt={series.creatorName}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-500/40"
                  />
                  <div>
                    <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">AI Creator Studio</div>
                    <h4 className="text-base font-extrabold text-white">{series.creatorName}</h4>
                    <p className="text-xs text-slate-400">Verified AI Series Producer</p>
                  </div>
                </div>

                <div className="pt-2 space-y-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Studio Focus:</span>
                    <span className="font-semibold text-white">Serialized Anime & Sci-Fi</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Series Subscribers:</span>
                    <span className="font-semibold text-cyan-400 font-mono">215K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Master Engine:</span>
                    <span className="font-semibold text-purple-300 font-mono">{series.aiModelUsed.split('+')[0]}</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigate('/creator')}
                  className="w-full justify-center font-bold"
                >
                  View Studio Portfolio
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AI GENERATION TELEMETRY */}
        {activeTab === 'ai_telemetry' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/20 shadow-xl space-y-6">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Cpu className="w-4 h-4" /> Neural Series Consistency Pipeline
              </div>
              <h3 className="text-xl font-extrabold text-white">Multi-Episode Latent Architecture</h3>
              <p className="text-xs text-slate-400">How characters, environments, and physics are kept consistent across seasons.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Latent Character LoRAs</span>
                <p className="text-sm font-bold text-purple-300 font-mono">{series.aiModelUsed}</p>
                <p className="text-xs text-slate-500">Fine-tuned persona embeddings ensure 100% facial and wardrobe continuity.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Synthetic Dialogue Engine</span>
                <p className="text-sm font-bold text-cyan-300 font-mono">ElevenLabs Neural + OpenAI Audio Stems</p>
                <p className="text-xs text-slate-500">Emotionally dynamic vocal tracks with 3D binaural reverb positioning.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Cinematic Render Quality</span>
                <p className="text-sm font-bold text-emerald-400 font-mono">4K Ultra HD @ 60 FPS + Dolby Atmos</p>
                <p className="text-xs text-slate-500">Continuous optical flow interpolation and multi-layer compositing.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SYNTHETIC CAST */}
        {activeTab === 'cast' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/20 shadow-xl space-y-6">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Users className="w-4 h-4" /> AI Cast Ensemble
              </div>
              <h3 className="text-xl font-extrabold text-white">Synthesized Cast Members</h3>
              <p className="text-xs text-slate-400">Characters generated with consistent latent weights across all episodes.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { name: 'Commander Valen (AI)', role: 'Lead Protagonist', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80' },
                { name: 'Dr. Seline Vance', role: 'Cybernetic Neuro-Specialist', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80' },
                { name: 'Kaelen 9', role: 'Sentient Tactical Android', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80' },
                { name: 'Aegis Core (Voice)', role: 'Planetary AI Interface', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80' }
              ].map((actor) => (
                <div key={actor.name} className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 text-center space-y-3">
                  <img
                    src={actor.avatar}
                    alt={actor.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-purple-500/40"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-white truncate">{actor.name}</h5>
                    <p className="text-[11px] text-cyan-400">{actor.role}</p>
                    <span className="text-[10px] text-slate-500 font-mono">Continuous AI Persona</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: REVIEWS & USER RATING */}
        {activeTab === 'reviews' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/20 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">Viewer Reviews & Season Ratings</h3>
                <p className="text-xs text-slate-400">Based on {(series.totalRatingsCount || 18500).toLocaleString()} verified community streams.</p>
              </div>

              {/* Interactive Star Rating */}
              <div className="p-3 rounded-2xl bg-[#080a14] border border-purple-500/30 flex items-center gap-2">
                <span className="text-xs text-slate-300 font-bold">Your Rating:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => handleRateSeries(star)}
                      className="text-slate-600 hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          (hoverRating || userRating) >= star ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
              {[
                { user: 'OtakuAI_Critique', rating: 5, date: '1 day ago', comment: 'The character consistency in Episode 2 is astonishing! No facial flickering, perfectly timed synthetic lip-sync, and high-octane battle animation.' },
                { user: 'CyberSagaViewer', rating: 5, date: '4 days ago', comment: 'Binge-watched the entire season in one evening. Can’t wait for Season 2!' },
                { user: 'NeuralDirector_X', rating: 4, date: '1 week ago', comment: 'The world lore is rich and immersive. Great spatial audio mix during the dogfight sequences.' }
              ].map((rev) => (
                <div key={rev.user} className="p-4 rounded-2xl bg-[#080a14] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-purple-900 flex items-center justify-center text-xs font-bold text-cyan-300">
                        {rev.user[0]}
                      </div>
                      <span className="text-xs font-bold text-white">{rev.user}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 text-xs">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                      <span className="text-slate-500 text-[10px] ml-1 font-mono">{rev.date}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. "MORE SERIES LIKE THIS" RECOMMENDATIONS RAIL */}
        <div className="pt-8">
          <ContentRail
            title="More Web Series Like This"
            subtitle="Serialized AI productions with connected universes and lore"
            items={relatedSeries}
            aspect="portrait"
          />
        </div>
      </div>

      {/* 4. TRAILER PREVIEW MODAL */}
      <Modal
        isOpen={showTrailerModal}
        onClose={() => setShowTrailerModal(false)}
        title={`${series.title} — Official Series Trailer`}
        maxWidth="2xl"
      >
        <div className="space-y-4">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-purple-500/30">
            <video
              src={series.trailerUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Badge variant="cyan" size="xs">4K Trailer</Badge>
              <span>Engine: {series.aiModelUsed}</span>
            </div>

            <Button
              size="sm"
              variant="cyan"
              onClick={() => {
                setShowTrailerModal(false);
                navigate(`/watch/${series.id}?ep=${episodes[0]?.id || 'ep-1'}`);
              }}
              leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
            >
              Watch S{selectedSeasonNumber}:E1
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

