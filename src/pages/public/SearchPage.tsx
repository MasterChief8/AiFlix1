import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS, MOCK_GENRES } from '../../data/mockData';
import { ContentCard } from '../../components/streaming/ContentCard';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Search, 
  X, 
  Clock, 
  TrendingUp, 
  Film, 
  Tv, 
  RotateCcw,
  Compass,
  Cpu,
  SlidersHorizontal
} from 'lucide-react';

const RECENT_SEARCHES_KEY = 'aiflix_recent_searches';

const DEFAULT_POPULAR_SEARCHES = [
  'Cyberpunk 2099',
  'Space Opera',
  'Sora 4K Ultra',
  'Anime Samurai',
  'Psychological',
  'Dolby Vision',
  'Neural Heist',
  'Quantum Odyssey'
];

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  // Search and Filter States
  const [query, setQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'movie' | 'series'>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [selectedModel, setSelectedModel] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'match' | 'rating' | 'newest'>('relevance');

  // Recent Searches state synced with localStorage
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['Neo-Tokyo', 'Silicon Monolith', 'Cyberpunk Anime'];
  });

  // Focus search input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Save to recent searches helper
  const handleSaveSearch = (searchTerm: string) => {
    if (!searchTerm.trim()) return;
    const term = searchTerm.trim();
    const filtered = recentSearches.filter((s) => s.toLowerCase() !== term.toLowerCase());
    const updated = [term, ...filtered].slice(0, 6);
    setRecentSearches(updated);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
  };

  const handleRemoveRecentSearch = (e: React.MouseEvent, termToRemove: string) => {
    e.stopPropagation();
    const updated = recentSearches.filter((s) => s !== termToRemove);
    setRecentSearches(updated);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
  };

  const handleClearAllRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  };

  // AI Models available in mock data
  const aiModelsList = ['All', 'Sora 4K', 'Runway Gen-3', 'Flux.1 Pro', 'Midjourney Niji 6'];

  // Filter and Search Algorithm
  const searchResults = useMemo(() => {
    let results = [...MOCK_MEDIA_ITEMS];

    // 1. Query string matching
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      results = results.filter((item) => {
        const titleMatch = item.title.toLowerCase().includes(q);
        const descMatch = item.description.toLowerCase().includes(q);
        const loglineMatch = item.logline.toLowerCase().includes(q);
        const genreMatch = item.genre.some((g) => g.toLowerCase().includes(q));
        const tagsMatch = item.tags.some((t) => t.toLowerCase().includes(q));
        const creatorMatch = item.creatorName.toLowerCase().includes(q);
        const aiModelMatch = item.aiModelUsed.toLowerCase().includes(q);
        return titleMatch || descMatch || loglineMatch || genreMatch || tagsMatch || creatorMatch || aiModelMatch;
      });
    }

    // 2. Type Filter (Movies vs Series)
    if (typeFilter !== 'all') {
      results = results.filter((item) => item.type === typeFilter);
    }

    // 3. Genre Filter
    if (selectedGenre !== 'All') {
      results = results.filter((item) => item.genre.includes(selectedGenre));
    }

    // 4. AI Model Filter
    if (selectedModel !== 'All') {
      results = results.filter((item) =>
        item.aiModelUsed.toLowerCase().includes(selectedModel.toLowerCase())
      );
    }

    // 5. Sorting
    results.sort((a, b) => {
      if (sortBy === 'match') return b.matchPercentage - a.matchPercentage;
      if (sortBy === 'rating') return b.ratingScore - a.ratingScore;
      if (sortBy === 'newest') return b.releaseYear - a.releaseYear;
      // Relevance defaults to highest views & matches
      return (b.views || 0) - (a.views || 0);
    });

    return results;
  }, [query, typeFilter, selectedGenre, selectedModel, sortBy]);

  const handleResetFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setSelectedGenre('All');
    setSelectedModel('All');
    setSortBy('relevance');
  };

  const isFiltered = query || typeFilter !== 'all' || selectedGenre !== 'All' || selectedModel !== 'All';

  return (
    <div className="min-h-screen bg-[#07080e] pt-24 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. HERO SEARCH INPUT HEADER */}
        <div className="space-y-4 max-w-4xl mx-auto text-center pt-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 text-cyan-300 border border-purple-500/30 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" /> Generative Catalog Search
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-display">
            Discover <span className="gradient-aiflix-text">AI Cinema & Series</span>
          </h1>

          {/* Search Box Input Bar */}
          <div className="relative w-full max-w-3xl mx-auto shadow-2xl shadow-purple-950/60">
            <Search className="w-5 h-5 text-purple-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search by title, prompt style, genre, AI model, or creator..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && query.trim()) {
                  handleSaveSearch(query);
                }
              }}
              className="w-full pl-12 pr-12 py-3.5 sm:py-4 rounded-2xl bg-[#0e1224] border-2 border-purple-500/30 text-sm sm:text-base text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400 focus:shadow-[0_0_25px_rgba(0,240,255,0.25)] transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* 2. RECENT SEARCHES & POPULAR SUGGESTIONS (When no active query) */}
        {!query && (
          <div className="max-w-4xl mx-auto space-y-6 pt-2">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" /> Recent Searches
                  </span>
                  <button
                    onClick={handleClearAllRecent}
                    className="hover:text-purple-400 text-[11px] transition-colors cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <div
                      key={term}
                      onClick={() => {
                        setQuery(term);
                        handleSaveSearch(term);
                      }}
                      className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0e1224] border border-purple-500/25 hover:border-cyan-400 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer shadow-sm select-none"
                    >
                      <span>{term}</span>
                      <button
                        onClick={(e) => handleRemoveRecentSearch(e, term)}
                        className="text-slate-500 group-hover:text-rose-400 transition-colors p-0.5"
                        title="Remove"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Topics */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-purple-400" /> Trending Topics
              </div>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      handleSaveSearch(term);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#0e1224] border border-slate-800 hover:border-purple-500 hover:text-cyan-300 text-xs text-slate-400 transition-all cursor-pointer font-medium select-none"
                  >
                    #{term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. MULTI-FACET FILTER TOOLBAR */}
        <div className="p-4 sm:p-5 rounded-3xl bg-[#0e1224]/90 backdrop-blur-xl border border-purple-500/20 shadow-xl space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Type Switcher Pills */}
            <div className="flex items-center gap-1.5 bg-[#080a14] border border-purple-500/30 rounded-2xl p-1 shrink-0">
              <button
                onClick={() => setTypeFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  typeFilter === 'all' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                All Content
              </button>
              <button
                onClick={() => setTypeFilter('movie')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  typeFilter === 'movie' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" /> Movies
              </button>
              <button
                onClick={() => setTypeFilter('series')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  typeFilter === 'series' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Tv className="w-3.5 h-3.5" /> Web Series
              </button>
            </div>

            {/* AI Model Dropdown + Sort Selector */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* AI Model Filter */}
              <div className="flex items-center gap-1.5 bg-[#080a14] border border-purple-500/30 rounded-xl px-3 py-1.5 shrink-0">
                <Cpu className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-[11px] text-slate-400 uppercase font-bold">AI Model:</span>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="bg-transparent text-xs text-white font-semibold focus:outline-hidden cursor-pointer"
                >
                  {aiModelsList.map((m) => (
                    <option key={m} value={m} className="bg-[#0e1224] text-white">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1.5 bg-[#080a14] border border-purple-500/30 rounded-xl px-3 py-1.5 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[11px] text-slate-400 uppercase font-bold">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs text-white font-semibold focus:outline-hidden cursor-pointer"
                >
                  <option value="relevance" className="bg-[#0e1224] text-white">Relevance</option>
                  <option value="match" className="bg-[#0e1224] text-white">Match Percentage</option>
                  <option value="rating" className="bg-[#0e1224] text-white">Rating Score</option>
                  <option value="newest" className="bg-[#0e1224] text-white">Newest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Genre Chips Horizontal Rail */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 border-t border-slate-800/80">
            {MOCK_GENRES.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  selectedGenre === genre
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold shadow-md'
                    : 'bg-[#080a14] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* 4. SEARCH RESULTS HEADER */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <div>
            {query ? (
              <span>
                Found <strong className="text-white text-sm">{searchResults.length}</strong> matching titles for "
                <strong className="text-cyan-400">{query}</strong>"
              </span>
            ) : (
              <span>
                Showing <strong className="text-white text-sm">{searchResults.length}</strong> titles in catalog
              </span>
            )}
          </div>

          {isFiltered && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-purple-400 hover:text-purple-300 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}
        </div>

        {/* 5. SEARCH RESULTS GRID */}
        {searchResults.length === 0 ? (
          <EmptyState
            icon={<Search className="w-10 h-10 text-purple-400" />}
            title="No Results Found"
            description={`We couldn't find any movies or web series matching "${query}". Try searching for alternative keywords like "Cyberpunk", "Space", or "Anime".`}
            actionText="Reset All Filters"
            onAction={handleResetFilters}
            className="py-16"
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {searchResults.map((item) => (
              <ContentCard
                key={item.id}
                media={item}
                aspect="portrait"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

