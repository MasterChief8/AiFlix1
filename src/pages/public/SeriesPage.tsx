import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS, MOCK_GENRES } from '../../data/mockData';
import { ContentCard } from '../../components/streaming/ContentCard';
import { ContentRail } from '../../components/streaming/ContentRail';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Skeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/EmptyState';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { 
  Tv, 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  Play, 
  Plus, 
  Check, 
  LayoutGrid, 
  Grid2X2,
  X,
  RotateCcw,
  Layers,
  Loader2,
  CheckCircle2
} from 'lucide-react';

const INITIAL_BATCH_SIZE = 6;
const BATCH_INCREMENT = 6;

export const SeriesPage: React.FC = () => {
  const navigate = useNavigate();
  const { isInMyList, toggleMyList } = useWatchlistStore();
  const { addToast } = useToastStore();
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Filter States
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'trending' | 'match' | 'newest' | 'rating' | 'seasons'>('trending');
  const [aiOnly, setAiOnly] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'normal' | 'compact'>('normal');

  // Infinite Scroll State
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  // Filter only series from all media items
  const allSeries = useMemo(() => {
    return MOCK_MEDIA_ITEMS.filter((m) => m.type === 'series');
  }, []);

  // Featured Series for Top Billboard
  const featuredSeries = allSeries[0] || MOCK_MEDIA_ITEMS[1] || MOCK_MEDIA_ITEMS[0];
  const isFeaturedInList = isInMyList(featuredSeries.id);

  // Filtered & Sorted Series
  const filteredSeries = useMemo(() => {
    let result = [...allSeries];

    // 1. Genre filter
    if (selectedGenre !== 'All') {
      result = result.filter((s) => s.genre.includes(selectedGenre));
    }

    // 2. Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.genre.some((g) => g.toLowerCase().includes(q)) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 3. AI Originals Only
    if (aiOnly) {
      result = result.filter((s) => s.isAiOriginal);
    }

    // 4. Sorting
    result.sort((a, b) => {
      if (sortBy === 'trending') return (b.views || 0) - (a.views || 0);
      if (sortBy === 'match') return b.matchPercentage - a.matchPercentage;
      if (sortBy === 'newest') return b.releaseYear - a.releaseYear;
      if (sortBy === 'rating') return b.ratingScore - a.ratingScore;
      if (sortBy === 'seasons') return (b.seasons?.length || 1) - (a.seasons?.length || 1);
      return 0;
    });

    return result;
  }, [allSeries, selectedGenre, searchQuery, aiOnly, sortBy]);

  // Sliced series for infinite scroll
  const displayedSeries = filteredSeries.slice(0, visibleCount);
  const hasMore = visibleCount < filteredSeries.length;

  // Reset pagination on filter change
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE);
  }, [selectedGenre, searchQuery, aiOnly, sortBy]);

  // Seamless Automatic Infinite Scroll Observer
  useEffect(() => {
    if (!hasMore || isLoadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasMore && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(filteredSeries.length, prev + BATCH_INCREMENT));
            setIsLoadingMore(false);
          }, 350);
        }
      },
      {
        root: null,
        rootMargin: '300px', // Pre-fetch before user hits the exact bottom
        threshold: 0.1
      }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) {
        observer.unobserve(currentSentinel);
      }
    };
  }, [hasMore, isLoadingMore, filteredSeries.length]);

  // Curated category rows
  const cyberpunkSeries = allSeries.filter((s) => s.genre.includes('Cyberpunk') || s.genre.includes('Anime Style'));
  const sciFiSeries = allSeries.filter((s) => s.genre.includes('Sci-Fi & Space'));

  const handleResetFilters = () => {
    setSelectedGenre('All');
    setSearchQuery('');
    setSortBy('trending');
    setAiOnly(false);
    setVisibleCount(INITIAL_BATCH_SIZE);
  };

  const handleToggleFeaturedList = () => {
    const added = toggleMyList(featuredSeries.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${featuredSeries.title}" updated in your list.`,
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#07080e] pb-28 text-slate-100 overflow-x-hidden">
      {/* 1. FEATURED SERIES BILLBOARD */}
      <div className="relative w-full h-[52vh] min-h-[420px] max-h-[580px] overflow-hidden flex flex-col justify-end">
        {/* Background Artwork */}
        <div className="absolute inset-0">
          <img
            src={featuredSeries.backdropUrl}
            alt={featuredSeries.title}
            className="w-full h-full object-cover object-center transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080e] via-[#07080e]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080e]/90 via-[#07080e]/40 to-transparent" />
        </div>

        {/* Featured Content Details */}
        <div className="relative max-w-[1800px] mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 pt-24 pb-12 z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="cyan" size="xs">
              <Sparkles className="w-2.5 h-2.5 mr-1" /> Featured Series
            </Badge>
            <Badge variant="purple" size="xs">
              <Layers className="w-2.5 h-2.5 mr-1" /> {featuredSeries.seasons?.length || 1} Season
            </Badge>
            <Badge variant="green" size="xs">
              {featuredSeries.matchPercentage}% Match
            </Badge>
            <Badge variant="solid-dark" size="xs">
              {featuredSeries.ageRating}
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight font-display">
            {featuredSeries.title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 max-w-xl leading-relaxed">
            {featuredSeries.description}
          </p>

          <div className="flex items-center gap-3 pt-1">
            <Button
              size="sm"
              variant="cyan"
              onClick={() => navigate(`/series/${featuredSeries.id}`)}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="font-bold shadow-lg"
            >
              Watch S1:E1
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={handleToggleFeaturedList}
              leftIcon={isFeaturedInList ? <Check className="w-4 h-4 text-cyan-400" /> : <Plus className="w-4 h-4" />}
            >
              {isFeaturedInList ? 'In My List' : 'Add to List'}
            </Button>
          </div>
        </div>
      </div>

      {/* 2. MAIN CATALOG FILTER & GRID SECTION */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-6 -mt-4 relative z-20">
        {/* Controls Toolbar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-[#0e1224]/90 backdrop-blur-xl border border-purple-500/20 shadow-xl space-y-4">
          {/* Top Row: Search Input + Sorting + AI Toggle */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search web series by title, seasons, or lore..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Right Cluster: AI Only Filter + Sort Dropdown + Grid Toggle */}
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar flex-wrap sm:flex-nowrap">
              {/* AI Only Toggle Button */}
              <button
                onClick={() => setAiOnly(!aiOnly)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer select-none shrink-0 ${
                  aiOnly
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-950/50'
                    : 'bg-[#080a14] border-purple-500/30 text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Originals</span>
              </button>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-1.5 bg-[#080a14] border border-purple-500/30 rounded-xl px-2.5 py-1.5 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs text-slate-200 font-semibold focus:outline-hidden cursor-pointer"
                >
                  <option value="trending" className="bg-[#0e1224] text-white">Trending</option>
                  <option value="match" className="bg-[#0e1224] text-white">Highest Match %</option>
                  <option value="seasons" className="bg-[#0e1224] text-white">Most Seasons</option>
                  <option value="newest" className="bg-[#0e1224] text-white">Newest First</option>
                  <option value="rating" className="bg-[#0e1224] text-white">Top Rated</option>
                </select>
              </div>

              {/* View Layout Toggle */}
              <div className="hidden sm:flex items-center bg-[#080a14] border border-purple-500/30 rounded-xl p-0.5 shrink-0">
                <button
                  onClick={() => setViewMode('normal')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'normal' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Large Grid"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('compact')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'compact' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Compact Grid"
                >
                  <Grid2X2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Genre Pills Rail */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {MOCK_GENRES.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  selectedGenre === genre
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold shadow-md shadow-purple-950/60'
                    : 'bg-[#080a14] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count Header */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <div>
            Showing <strong className="text-white">{displayedSeries.length}</strong> of <strong className="text-white">{filteredSeries.length}</strong> Web Series
            {selectedGenre !== 'All' && <span> in <strong className="text-cyan-400">{selectedGenre}</strong></span>}
          </div>
          {(selectedGenre !== 'All' || searchQuery || aiOnly) && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-purple-400 hover:text-purple-300 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}
        </div>

        {/* 3. SERIES GRID */}
        {filteredSeries.length === 0 ? (
          <EmptyState
            icon={<Tv className="w-10 h-10 text-purple-400" />}
            title="No Web Series Found"
            description="No series matched your active search query or genre filter. Try resetting filters or exploring other genres."
            actionText="Reset All Filters"
            onAction={handleResetFilters}
            className="py-16"
          />
        ) : (
          <div
            className={`grid gap-4 sm:gap-6 ${
              viewMode === 'normal'
                ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5'
                : 'grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7'
            }`}
          >
            {displayedSeries.map((series) => (
              <ContentCard
                key={series.id}
                media={series}
                aspect="portrait"
              />
            ))}

            {/* Shimmer Skeletons automatically shown while loading next batch */}
            {isLoadingMore && (
              <>
                <Skeleton variant="poster" />
                <Skeleton variant="poster" />
                <Skeleton variant="poster" className="hidden sm:block" />
                <Skeleton variant="poster" className="hidden md:block" />
              </>
            )}
          </div>
        )}

        {/* 4. SEAMLESS INFINITE SCROLL SENTINEL & FOOTER */}
        {filteredSeries.length > 0 && (
          <div className="pt-8 pb-4 flex flex-col items-center justify-center">
            {/* Sentinel element observed by IntersectionObserver */}
            <div ref={sentinelRef} className="h-6 w-full flex items-center justify-center">
              {isLoadingMore && (
                <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold py-2">
                  <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
                  <span>Streaming more AI web series...</span>
                </div>
              )}
            </div>

            {/* When all series are loaded */}
            {!hasMore && displayedSeries.length >= filteredSeries.length && (
              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-xs text-slate-300 shadow-md mt-4">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>You’ve reached the end of the AI series catalog</span>
              </div>
            )}
          </div>
        )}

        {/* 5. CURATED SERIES SHOWCASE RAILS */}
        <div className="pt-8 space-y-6">
          {cyberpunkSeries.length > 0 && (
            <ContentRail
              title="Cyberpunk & Anime Web Series"
              subtitle="Serialized anime sagas and cybernetic adventures"
              items={cyberpunkSeries}
              aspect="landscape"
            />
          )}

          {sciFiSeries.length > 0 && (
            <ContentRail
              title="Deep Space & Planetary Chronicles"
              subtitle="Multi-episode voyages through the interstellar frontier"
              items={sciFiSeries}
              aspect="portrait"
            />
          )}
        </div>
      </div>
    </div>
  );
};
