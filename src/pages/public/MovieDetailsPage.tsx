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
  Film, 
  Cpu, 
  Users, 
  Layers, 
  Clapperboard, 
  Volume2, 
  VolumeX, 
  ArrowLeft,
  CheckCircle2,
  Tv,
  MessageSquare
} from 'lucide-react';

export const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isInMyList, toggleMyList, addDownload } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'ai_telemetry' | 'cast' | 'reviews'>('overview');
  const [showTrailerModal, setShowTrailerModal] = useState<boolean>(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  // Find the movie item
  const movie = useMemo(() => {
    return MOCK_MEDIA_ITEMS.find((m) => m.id === id) || MOCK_MEDIA_ITEMS[0];
  }, [id]);

  const inList = isInMyList(movie.id);

  // Related movies
  const relatedMovies = useMemo(() => {
    return MOCK_MEDIA_ITEMS.filter(
      (m) => m.id !== movie.id && (m.genre.some((g) => movie.genre.includes(g)) || m.type === movie.type)
    ).slice(0, 10);
  }, [movie]);

  const handleToggleList = () => {
    const added = toggleMyList(movie.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${movie.title}" has been updated in your list.`,
      type: 'info'
    });
  };

  const handleDownload = () => {
    addDownload(movie);
    addToast({
      title: 'Download Started',
      description: `"${movie.title}" is now downloading for offline viewing.`,
      type: 'success'
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast({
        title: 'Link Copied',
        description: 'Movie URL copied to your clipboard.',
        type: 'info'
      });
    }
  };

  const handleRateMovie = (rating: number) => {
    setUserRating(rating);
    addToast({
      title: 'Rating Submitted',
      description: `You rated "${movie.title}" ${rating} stars!`,
      type: 'success'
    });
  };

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#07080e] pt-32 pb-24 text-slate-100 max-w-7xl mx-auto px-4">
        <EmptyState
          icon={<Film className="w-12 h-12 text-purple-400" />}
          title="Movie Not Found"
          description="The AI movie you requested does not exist in our generative archives."
          actionText="Browse Movies"
          onAction={() => navigate('/movies')}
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
            src={movie.backdropUrl}
            alt={movie.title}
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
            {movie.isAiOriginal && (
              <Badge variant="cyan" size="xs">
                <Sparkles className="w-2.5 h-2.5 mr-1" /> AI Original
              </Badge>
            )}
            <Badge variant="purple" size="xs">
              {movie.aspectRatio || '2.39:1'}
            </Badge>
            <Badge variant="green" size="xs">
              {movie.matchPercentage}% Match
            </Badge>
            <Badge variant="solid-dark" size="xs">
              {movie.ageRating}
            </Badge>
            <span className="text-xs font-mono text-slate-300 font-semibold">{movie.duration}</span>
            <span className="text-xs font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded-md border border-cyan-500/30">
              4K Ultra HD
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight font-display drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
            {movie.title}
          </h1>

          {/* Logline */}
          <p className="text-xs sm:text-sm font-medium text-cyan-300/90 italic max-w-2xl">
            "{movie.logline}"
          </p>

          {/* Synopsis Short */}
          <p className="text-xs sm:text-sm md:text-base text-slate-200 line-clamp-3 leading-relaxed max-w-2xl font-normal drop-shadow-md">
            {movie.description}
          </p>

          {/* Primary Action Buttons Cluster */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <Button
              size="md"
              variant="cyan"
              onClick={() => navigate(`/watch/${movie.id}`)}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="font-bold shadow-xl shadow-cyan-950/80"
            >
              Play Full Movie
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
              title="Download for Offline"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-slate-900/80 border border-purple-500/30 text-slate-300 hover:text-purple-400 hover:border-purple-400 transition-all cursor-pointer shadow-md"
              title="Share Movie"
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

      {/* 2. TABBED METADATA & TELEMETRY SECTION */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8 mt-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-purple-500/20 pb-2 overflow-x-auto no-scrollbar">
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
            <Star className="w-4 h-4" /> Community Reviews ({movie.ratingScore}/5)
          </button>
        </div>

        {/* TAB 1: OVERVIEW & LORE */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Full Description */}
              <div className="p-6 rounded-3xl bg-[#0e1224]/80 border border-purple-500/20 shadow-xl space-y-3">
                <h3 className="text-base font-extrabold text-white font-display">Synopsis & World Building</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {movie.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {movie.genre.map((g) => (
                    <span key={g} className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs text-purple-300 font-semibold">
                      {g}
                    </span>
                  ))}
                  {movie.tags.map((t) => (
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
                  <div className="text-sm font-bold text-white font-mono">{movie.releaseYear}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Runtime</div>
                  <div className="text-sm font-bold text-white font-mono">{movie.duration}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Rating Score</div>
                  <div className="text-sm font-bold text-amber-400 flex items-center gap-1 font-mono">
                    <Star className="w-3.5 h-3.5 fill-current" /> {movie.ratingScore} / 5.0
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0e1224]/80 border border-purple-500/20 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Global Views</div>
                  <div className="text-sm font-bold text-cyan-400 font-mono">{(movie.views || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Creator Studio Profile Card */}
            <div className="space-y-4">
              <div className="p-6 rounded-3xl bg-[#0e1224]/90 border border-purple-500/25 shadow-xl space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={movie.creatorAvatar}
                    alt={movie.creatorName}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-500/40"
                  />
                  <div>
                    <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">AI Creator Studio</div>
                    <h4 className="text-base font-extrabold text-white">{movie.creatorName}</h4>
                    <p className="text-xs text-slate-400">Verified AI Filmmaker</p>
                  </div>
                </div>

                <div className="pt-2 space-y-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Studio Focus:</span>
                    <span className="font-semibold text-white">Generative Sci-Fi & Action</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Subscribers:</span>
                    <span className="font-semibold text-cyan-400 font-mono">148K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Master Engine:</span>
                    <span className="font-semibold text-purple-300 font-mono">{movie.aiModelUsed.split('+')[0]}</span>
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

        {/* TAB 2: AI GENERATION TELEMETRY */}
        {activeTab === 'ai_telemetry' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/20 shadow-xl space-y-6">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Cpu className="w-4 h-4" /> Neural Synthesis Architecture
              </div>
              <h3 className="text-xl font-extrabold text-white">Generative Pipeline Specifications</h3>
              <p className="text-xs text-slate-400">Detailed latent space configuration and render metadata for this production.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Diffusion Engine</span>
                <p className="text-sm font-bold text-purple-300 font-mono">{movie.aiModelUsed}</p>
                <p className="text-xs text-slate-500">Full 60fps frame interpolation and coherent multi-shot latent sequencing.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Audio & Spatial Acoustics</span>
                <p className="text-sm font-bold text-cyan-300 font-mono">Suno V3 Neural + Dolby Atmos 5.1 Stems</p>
                <p className="text-xs text-slate-500">Synthesized multi-track orchestral scores with 3D binaural positioning.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold">Upscaling & Color Grade</span>
                <p className="text-sm font-bold text-emerald-400 font-mono">RealESRGAN 4K + DaVinci Neural LUT</p>
                <p className="text-xs text-slate-500">4K Ultra HD render with high dynamic range color space (BT.2020).</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SYNTHETIC CAST */}
        {activeTab === 'cast' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/20 shadow-xl space-y-6">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Users className="w-4 h-4" /> AI Persona Ensemble
              </div>
              <h3 className="text-xl font-extrabold text-white">Synthesized Actors & Voice Models</h3>
              <p className="text-xs text-slate-400">Characters rendered with generative facial consistency and synthetic vocal dubs.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { name: 'Kira Vance (AI Persona)', role: 'Protagonist / Neural Hacker', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80' },
                { name: 'Marcus Thorne', role: 'Chief Cyber Inquisitor', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80' },
                { name: 'S-704 Sentinel Core', role: 'Sentient AI Voice', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80' },
                { name: 'Dr. Elena Rostova', role: 'Lead Quantum Physicist', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80' }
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
                    <span className="text-[10px] text-slate-500 font-mono">AI Latent Character</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: REVIEWS & USER RATING */}
        {activeTab === 'reviews' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/20 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">Audience Sentiment & Ratings</h3>
                <p className="text-xs text-slate-400">Based on {(movie.totalRatingsCount || 12000).toLocaleString()} verified viewer streams.</p>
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
                      onClick={() => handleRateMovie(star)}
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
                { user: 'CyberCritique_99', rating: 5, date: '2 days ago', comment: 'The lighting consistency and coherent reflections in this Sora 4K production are completely mindblowing. Better cinematography than most 200M Hollywood blockbusters.' },
                { user: 'NeuralCinematics', rating: 5, date: '1 week ago', comment: 'Incredible pacing and spatial sound design. The climax scene inside the quantum core gave me genuine chills.' },
                { user: 'SciFi_Dev_Alex', rating: 4, date: '2 weeks ago', comment: 'Spectacular world-building. Loved the cyberpunk aesthetic and seamless character transitions.' }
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

        {/* 3. "MORE LIKE THIS" RECOMMENDATIONS RAIL */}
        <div className="pt-8">
          <ContentRail
            title="More Like This"
            subtitle="AI films and sagas with matching quantum aesthetics and genres"
            items={relatedMovies}
            aspect="portrait"
          />
        </div>
      </div>

      {/* 4. TRAILER PREVIEW MODAL */}
      <Modal
        isOpen={showTrailerModal}
        onClose={() => setShowTrailerModal(false)}
        title={`${movie.title} — Official AI Trailer`}
        maxWidth="2xl"
      >
        <div className="space-y-4">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-purple-500/30">
            <video
              src={movie.trailerUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Badge variant="cyan" size="xs">4K Trailer</Badge>
              <span>Engine: {movie.aiModelUsed}</span>
            </div>

            <Button
              size="sm"
              variant="cyan"
              onClick={() => {
                setShowTrailerModal(false);
                navigate(`/watch/${movie.id}`);
              }}
              leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
            >
              Watch Full Movie
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

