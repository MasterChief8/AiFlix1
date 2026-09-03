import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { ContentRail } from '../../components/streaming/ContentRail';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { 
  Play, 
  Plus, 
  Check, 
  Share2, 
  Download, 
  Star, 
  Film, 
  Users, 
  Volume2, 
  VolumeX, 
  ArrowLeft,
  Clapperboard,
  Tv
} from 'lucide-react';

export const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isInMyList, toggleMyList, addDownload } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'cast' | 'reviews'>('overview');
  const [showTrailerModal, setShowTrailerModal] = useState<boolean>(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Synchronize audio muted state with trailer video element
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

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
        description: 'Direct link to movie copied to clipboard.',
        type: 'info'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#06070a] text-slate-100 pb-28 overflow-x-hidden">
      {/* 1. CINEMATIC BACKDROP HERO (Video Trailer or High-Res Artwork) */}
      <div className="relative w-full h-[65vh] min-h-[520px] sm:min-h-[480px] max-h-[720px] overflow-hidden">
        {/* Base Poster Image */}
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover object-center"
        />

        {/* Video Trailer Engine: Autoplays in background if trailerUrl is present */}
        {movie.trailerUrl && (
          <video
            ref={videoRef}
            key={`movie-trailer-${movie.id}`}
            src={movie.trailerUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center animate-in fade-in duration-700"
          />
        )}

        {/* Multi-gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-[#06070a]/70 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070a]/90 via-[#06070a]/40 to-transparent pointer-events-none" />

        {/* Back navigation button */}
        <div className="absolute top-24 left-4 sm:left-8 md:left-12 lg:left-16 z-20">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/15 text-xs text-white transition-all cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>

        {/* Audio Mute/Unmute Toggle Button */}
        {movie.trailerUrl && (
          <div className="absolute right-4 sm:right-8 md:right-12 lg:right-16 bottom-8 z-20">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/15 text-white hover:scale-105 transition-all cursor-pointer shadow-lg"
              aria-label={isMuted ? 'Unmute Trailer Audio' : 'Mute Trailer Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />}
            </button>
          </div>
        )}

        {/* Hero Bottom Meta Area */}
        <div className="absolute bottom-0 inset-x-0 max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-8 z-10">
          <div className="max-w-3xl space-y-4">
            {/* Badges Strip */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
              {movie.isOriginal && (
                <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-white backdrop-blur-md border border-white/15 text-[10px] font-bold">
                  AIPHLIX ORIGINAL
                </span>
              )}
              {movie.trailerUrl && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-cyan-400/15 text-cyan-300 backdrop-blur-md border border-cyan-400/25 text-[10px] font-bold tracking-wider">
                  <Play className="w-2.5 h-2.5 fill-current" /> TRAILER
                </span>
              )}
              <span className="text-emerald-400">{movie.matchPercentage}% Match</span>
              <span>•</span>
              <span>{movie.releaseYear}</span>
              <span>•</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-white/10 text-white text-[10px] font-mono">{movie.contentRating}</span>
              <span>•</span>
              <span className="font-mono">{movie.duration}</span>
              <span>•</span>
              <span className="text-cyan-400 font-mono text-[10px]">{movie.videoFormats?.[0] || '4K UHD'}</span>
              <span>•</span>
              <span className="text-slate-400 font-mono text-[10px]">{movie.audioFormats?.[0] || 'Dolby Atmos'}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              {movie.title}
            </h1>

            {/* Logline */}
            <p className="text-sm sm:text-base text-slate-200 font-medium italic">
              "{movie.logline}"
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="md"
                variant="primary"
                onClick={() => navigate(`/watch/${movie.id}`)}
                leftIcon={<Play className="w-4 h-4 fill-current" />}
                className="font-extrabold px-6 shadow-xl shadow-black/80"
              >
                Play Movie
              </Button>

              <Button
                size="md"
                variant="secondary"
                onClick={() => setShowTrailerModal(true)}
                leftIcon={<Clapperboard className="w-4 h-4" />}
              >
                Watch Trailer
              </Button>

              <Button
                size="md"
                variant="outline"
                onClick={handleToggleList}
                leftIcon={inList ? <Check className="w-4 h-4 text-cyan-400" /> : <Plus className="w-4 h-4" />}
              >
                {inList ? 'In Watchlist' : 'Watchlist'}
              </Button>

              <Button
                size="md"
                variant="outline"
                onClick={handleDownload}
                leftIcon={<Download className="w-4 h-4 text-slate-300" />}
                title="Download for offline"
              >
                Download
              </Button>

              <button
                onClick={handleShare}
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-300 hover:text-white transition-all cursor-pointer"
                title="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN DETAILS & TABS SECTION */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pt-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'overview'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Film className="w-4 h-4" /> Overview & Specs
          </button>

          <button
            onClick={() => setActiveTab('cast')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'cast'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Users className="w-4 h-4" /> Cast & Director
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'reviews'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Star className="w-4 h-4" /> Reviews & Ratings ({movie.ratingScore}/5)
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Full Description */}
              <div className="p-6 rounded-3xl bg-[#12141e] border border-white/10 shadow-xl space-y-3">
                <h3 className="text-base font-bold text-white">Storyline</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {movie.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {movie.genre.map((g) => (
                    <span key={g} className="px-3 py-1 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-slate-200 font-semibold">
                      {g}
                    </span>
                  ))}
                  {movie.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#12141e] border border-white/10 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Release Year</div>
                  <div className="text-sm font-bold text-white font-mono">{movie.releaseYear}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#12141e] border border-white/10 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Runtime</div>
                  <div className="text-sm font-bold text-white font-mono">{movie.duration}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#12141e] border border-white/10 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Rating Score</div>
                  <div className="text-sm font-bold text-amber-400 flex items-center gap-1 font-mono">
                    <Star className="w-3.5 h-3.5 fill-current" /> {movie.ratingScore} / 5.0
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#12141e] border border-white/10 space-y-1">
                  <div className="text-[11px] text-slate-400 uppercase font-bold">Global Streams</div>
                  <div className="text-sm font-bold text-cyan-400 font-mono">{(movie.views || 0).toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Production Studio & Technical Specs */}
            <div className="space-y-4">
              <div className="p-6 rounded-3xl bg-[#12141e] border border-white/10 shadow-xl space-y-4">
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Production Studio</div>
                  <h4 className="text-base font-extrabold text-white mt-1">{movie.studio}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Director: <strong className="text-white">{movie.director}</strong></p>
                </div>

                <div className="pt-3 space-y-2 border-t border-white/10 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Aspect Ratio:</span>
                    <span className="font-semibold text-white font-mono">{movie.aspectRatio} Widescreen</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Video Quality:</span>
                    <span className="font-semibold text-cyan-400 font-mono">{movie.videoFormats.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Audio Channels:</span>
                    <span className="font-semibold text-white font-mono">{movie.audioFormats.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CAST & DIRECTOR */}
        {activeTab === 'cast' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {movie.cast.map((c, i) => (
                <div key={i} className="p-4 rounded-2xl bg-[#12141e] border border-white/10 space-y-3 text-center">
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-white/20 shadow-md"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{c.name}</h4>
                    <p className="text-xs text-cyan-300">{c.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Community Audience Rating</h3>
                <p className="text-xs text-slate-400">Based on {movie.totalRatingsCount.toLocaleString()} verified subscriber ratings</p>
              </div>

              {/* Interactive Rating */}
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold mr-2 text-slate-300">Rate this:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => {
                      setUserRating(star);
                      addToast({ title: 'Rating Submitted', description: `You rated this ${star} / 5 stars.`, type: 'success' });
                    }}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-slate-600 hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        (hoverRating || userRating) >= star ? 'text-amber-400 fill-amber-400' : ''
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {[
                { user: 'Elena Vance', rating: 5, time: '3 days ago', comment: 'One of the best thrillers of the year! Incredible cinematography and soundtrack.' },
                { user: 'Marcus Wright', rating: 5, time: '1 week ago', comment: 'Non-stop entertainment from start to finish. The 4K HDR master looks breathtaking on OLED.' }
              ].map((rev, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#090a0f] border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-white">{rev.user}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{rev.time}</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, s) => (
                      <Star key={s} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. MORE LIKE THIS RECOMMENDATION RAIL (100% LANDSCAPE) */}
        <div className="pt-6">
          <ContentRail
            title="More Like This"
            subtitle="Recommended titles based on your selection"
            items={relatedMovies}
          />
        </div>
      </div>

      {/* TRAILER MODAL */}
      <Modal
        isOpen={showTrailerModal}
        onClose={() => setShowTrailerModal(false)}
        title={`${movie.title} — Official Trailer`}
        maxWidth="xl"
      >
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
          <video
            src={movie.trailerUrl}
            controls
            autoPlay
            className="w-full h-full object-cover"
          />
        </div>
      </Modal>
    </div>
  );
};
