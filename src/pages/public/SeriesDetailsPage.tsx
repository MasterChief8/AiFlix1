import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Tv, 
  Users, 
  ArrowLeft,
  Clapperboard,
  Clock,
  ChevronDown
} from 'lucide-react';

export const SeriesDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isInMyList, toggleMyList, addDownload } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'episodes' | 'overview' | 'cast' | 'reviews'>('episodes');
  const [selectedSeasonNumber, setSelectedSeasonNumber] = useState<number>(1);
  const [showTrailerModal, setShowTrailerModal] = useState<boolean>(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);

  // Find the series item
  const series = useMemo(() => {
    return MOCK_MEDIA_ITEMS.find((m) => m.id === id) || MOCK_MEDIA_ITEMS.find((m) => m.type === 'series') || MOCK_MEDIA_ITEMS[1];
  }, [id]);

  const inList = isInMyList(series.id);

  // Seasons and current season episodes
  const seasons = series.seasons || [
    {
      seasonNumber: 1,
      title: 'Season 1',
      episodes: [
        {
          id: `${series.id}-ep-1`,
          seasonNumber: 1,
          episodeNumber: 1,
          title: 'Episode 1: Pilot',
          description: 'A pivotal discovery sets off a sequence of unexpected events across the region.',
          duration: '54m',
          durationSeconds: 3240,
          thumbnailUrl: series.landscapePosterUrl || series.backdropUrl,
          videoUrl: series.videoUrl,
          progressPercent: 40
        },
        {
          id: `${series.id}-ep-2`,
          seasonNumber: 1,
          episodeNumber: 2,
          title: 'Episode 2: The Network',
          description: 'Alliances are tested as conflicting agendas come into direct confrontation.',
          duration: '52m',
          durationSeconds: 3120,
          thumbnailUrl: series.backdropUrl,
          videoUrl: series.videoUrl
        },
        {
          id: `${series.id}-ep-3`,
          seasonNumber: 1,
          episodeNumber: 3,
          title: 'Episode 3: Turning Point',
          description: 'A breakthrough provides the answers the team has been desperately searching for.',
          duration: '56m',
          durationSeconds: 3360,
          thumbnailUrl: series.landscapePosterUrl || series.backdropUrl,
          videoUrl: series.videoUrl
        }
      ]
    }
  ];

  const currentSeason = seasons.find((s) => s.seasonNumber === selectedSeasonNumber) || seasons[0];
  const episodes = currentSeason.episodes || [];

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
      description: `"${series.title}" updated.`,
      type: 'info'
    });
  };

  const handleDownload = () => {
    addDownload(series);
    addToast({
      title: 'Download Started',
      description: `Episode 1 of "${series.title}" is downloading.`,
      type: 'success'
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast({
        title: 'Link Copied',
        description: 'Direct link to TV series copied to clipboard.',
        type: 'info'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#06070a] text-slate-100 pb-28 overflow-x-hidden">
      {/* 1. CINEMATIC BACKDROP HERO */}
      <div className="relative w-full h-[65vh] min-h-[520px] sm:min-h-[480px] max-h-[720px] overflow-hidden">
        <img
          src={series.backdropUrl}
          alt={series.title}
          className="w-full h-full object-cover object-center"
        />

        {/* Multi-gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-[#06070a]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070a]/90 via-[#06070a]/40 to-transparent" />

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

        {/* Hero Bottom Meta Area */}
        <div className="absolute bottom-0 inset-x-0 max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-8 z-10">
          <div className="max-w-3xl space-y-4">
            {/* Badges Strip */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
              {series.isOriginal && (
                <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-white backdrop-blur-md border border-white/15 text-[10px] font-bold">
                  AIPHLIX ORIGINAL
                </span>
              )}
              <span className="text-emerald-400">{series.matchPercentage}% Match</span>
              <span>•</span>
              <span>{series.releaseYear}</span>
              <span>•</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-white/10 text-white text-[10px] font-mono">{series.contentRating}</span>
              <span>•</span>
              <span className="font-mono">{seasons.length} {seasons.length === 1 ? 'Season' : 'Seasons'}</span>
              <span>•</span>
              <span className="text-cyan-400 font-mono text-[10px]">{series.videoFormats?.[0] || '4K UHD'}</span>
              <span>•</span>
              <span className="text-slate-400 font-mono text-[10px]">{series.audioFormats?.[0] || 'Dolby Atmos'}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              {series.title}
            </h1>

            {/* Logline */}
            <p className="text-sm sm:text-base text-slate-200 font-medium italic">
              "{series.logline}"
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="md"
                variant="primary"
                onClick={() => navigate(`/watch/${series.id}`)}
                leftIcon={<Play className="w-4 h-4 fill-current" />}
                className="font-extrabold px-6 shadow-xl shadow-black/80"
              >
                Watch S1 E1
              </Button>

              <Button
                size="md"
                variant="secondary"
                onClick={() => setShowTrailerModal(true)}
                leftIcon={<Clapperboard className="w-4 h-4" />}
              >
                Trailer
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
            onClick={() => setActiveTab('episodes')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'episodes'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Tv className="w-4 h-4" /> Episodes & Seasons
          </button>

          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'overview'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Clock className="w-4 h-4" /> Overview & Specs
          </button>

          <button
            onClick={() => setActiveTab('cast')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'cast'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Users className="w-4 h-4" /> Cast & Crew
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'reviews'
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-[#12141e]'
            }`}
          >
            <Star className="w-4 h-4" /> Reviews ({series.ratingScore}/5)
          </button>
        </div>

        {/* TAB 1: EPISODES */}
        {activeTab === 'episodes' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Season Selector */}
            <div className="flex items-center justify-between">
              <div className="relative inline-block">
                <select
                  value={selectedSeasonNumber}
                  onChange={(e) => setSelectedSeasonNumber(Number(e.target.value))}
                  className="appearance-none bg-[#12141e] border border-white/15 text-white font-bold text-sm px-4 py-2.5 pr-10 rounded-xl focus:outline-hidden cursor-pointer"
                >
                  {seasons.map((s) => (
                    <option key={s.seasonNumber} value={s.seasonNumber} className="bg-[#12141e] text-white">
                      {s.title} ({s.episodes.length} Episodes)
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="text-xs text-slate-400">
                {episodes.length} Episodes available in {series.videoFormats[0] || '4K UHD'}
              </div>
            </div>

            {/* Episode Cards Grid */}
            <div className="space-y-4">
              {episodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => navigate(`/watch/${series.id}`)}
                  className="group p-4 rounded-2xl bg-[#12141e] border border-white/10 hover:border-white/30 transition-all flex flex-col sm:flex-row items-start sm:items-center gap-4 cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative w-full sm:w-56 aspect-video rounded-xl overflow-hidden bg-black shrink-0">
                    <img
                      src={ep.thumbnailUrl}
                      alt={ep.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="p-3 rounded-full bg-white/90 text-black group-hover:scale-110 transition-transform shadow-lg">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>
                    {typeof ep.progressPercent === 'number' && (
                      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20">
                        <div className="h-full bg-cyan-400" style={{ width: `${ep.progressPercent}%` }} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {ep.episodeNumber}. {ep.title}
                      </h4>
                      <span className="text-xs font-mono text-slate-400">{ep.duration}</span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-normal">
                      {ep.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-3xl bg-[#12141e] border border-white/10 shadow-xl space-y-3">
                <h3 className="text-base font-bold text-white">About the Series</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {series.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {series.genre.map((g) => (
                    <span key={g} className="px-3 py-1 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-slate-200 font-semibold">
                      {g}
                    </span>
                  ))}
                  {series.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#12141e] border border-white/10 shadow-xl space-y-4">
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Production Studio</div>
                <h4 className="text-base font-extrabold text-white mt-1">{series.studio}</h4>
                <p className="text-xs text-slate-400 mt-0.5">Showrunner: <strong className="text-white">{series.director}</strong></p>
              </div>

              <div className="pt-3 space-y-2 border-t border-white/10 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Quality:</span>
                  <span className="font-semibold text-cyan-400 font-mono">{series.videoFormats.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Audio:</span>
                  <span className="font-semibold text-white font-mono">{series.audioFormats.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CAST */}
        {activeTab === 'cast' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {series.cast.map((c, i) => (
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
        )}

        {/* TAB 4: REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Audience Reviews</h3>
                <p className="text-xs text-slate-400">Rated {series.ratingScore} out of 5 by subscribers</p>
              </div>
            </div>
            <p className="text-xs text-slate-300">
              "Masterful pacing and writing. Keeps you guessing right up until the final episode."
            </p>
          </div>
        )}

        {/* 3. MORE LIKE THIS RECOMMENDATION RAIL (100% LANDSCAPE) */}
        <div className="pt-6">
          <ContentRail
            title="More Like This"
            subtitle="Similar TV series you might enjoy"
            items={relatedSeries}
          />
        </div>
      </div>

      {/* TRAILER MODAL */}
      <Modal
        isOpen={showTrailerModal}
        onClose={() => setShowTrailerModal(false)}
        title={`${series.title} — Official Trailer`}
        maxWidth="xl"
      >
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
          <video
            src={series.trailerUrl}
            controls
            autoPlay
            className="w-full h-full object-cover"
          />
        </div>
      </Modal>
    </div>
  );
};
