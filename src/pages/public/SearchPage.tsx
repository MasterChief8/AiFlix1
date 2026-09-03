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
  SlidersHorizontal
} from 'lucide-react';

const RECENT_SEARCHES_KEY = 'aiphlix_recent_searches';

const DEFAULT_POPULAR_SEARCHES = [
  'Interstellar Odyssey',
  'Severance Colony',
  'Action & Thrillers',
  'Comedy',
  'Romance',
  'Now You See Me',
  '4K Ultra HD',
  'Dolby Atmos'
];

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  // Search and Filter States
  const [query, setQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'movie' | 'series'>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'match' | 'rating' | 'newest'>('relevance');

  // Recent Searches state synced with localStorage
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['Interstellar Odyssey', 'Severance Colony', 'Comedy'];
  });

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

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
        const directorMatch = item.director.toLowerCase().includes(q);
        const castMatch = item.cast.some((c) => c.name.toLowerCase().includes(q) || c.character.toLowerCase().includes(q));
        return titleMatch || descMatch || loglineMatch || genreMatch || tagsMatch || directorMatch || castMatch;
      });
    }

    // 2. Type filter
    if (typeFilter !== 'all') {
      results = results.filter((item) => item.type === typeFilter);
    }

    // 3. Genre filter
    if (selectedGenre !== 'All') {
      results = results.filter((item) => item.genre.includes(selectedGenre));
    }

    // 4. Sorting
    results.sort((a, b) => {
      if (sortBy === 'match') return b.matchPercentage - a.matchPercentage;
      if (sortBy === 'rating') return b.ratingScore - a.ratingScore;
      if (sortBy === 'newest') return b.releaseYear - a.releaseYear;
      return (b.views || 0) - (a.views || 0); // relevance defaults to views
    });

    return results;
  }, [query, typeFilter, selectedGenre, sortBy]);

  const handleSelectSearchPill = (term: string) => {
    setQuery(term);
    handleSaveSearch(term);
  };

  const handleResetFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setSelectedGenre('All');
    setSortBy('relevance');
  };

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. LARGE CINEMATIC SEARCH BAR */}
        <div className="relative max-w-4xl mx-auto space-y-4">
          <div className="relative">
            <Search className="w-6 h-6 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search movies, TV shows, actors, directors, genres..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveSearch(query);
              }}
              className="w-full pl-14 pr-14 py-4 sm:py-5 rounded-2xl sm:rounded-3xl bg-[#12141e] border border-white/10 hover:border-white/25 focus:border-cyan-400 text-sm sm:text-base md:text-lg text-white placeholder-slate-500 shadow-2xl focus:outline-hidden transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Clear Search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Quick Suggestions & Recent Searches Pills */}
          {!query && (
            <div className="space-y-4 pt-2">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> Recent Searches
                    </span>
                    <button
                      onClick={handleClearAllRecent}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {recentSearches.map((term) => (
                      <div
                        key={term}
                        onClick={() => handleSelectSearchPill(term)}
                        className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#12141e] border border-white/10 hover:border-white/30 text-xs text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <span>{term}</span>
                        <button
                          onClick={(e) => handleRemoveRecentSearch(e, term)}
                          className="text-slate-500 hover:text-rose-400 p-0.5 rounded-md cursor-pointer"
                          title="Remove"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Trending Suggestions */}
              <div className="space-y-2">
                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Popular on AIPHLIX
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {DEFAULT_POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSelectSearchPill(term)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#12141e] hover:bg-white/10 border border-white/10 hover:border-white/30 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 2. FILTER & SORT STRIP */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#12141e] border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Format Filter Tabs (All / Movies / Series) */}
            <div className="flex items-center gap-1 bg-[#090a0f] p-1 rounded-xl border border-white/10">
              {[
                { id: 'all', label: 'All Catalog' },
                { id: 'movie', label: 'Movies', icon: <Film className="w-3.5 h-3.5" /> },
                { id: 'series', label: 'TV Series', icon: <Tv className="w-3.5 h-3.5" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setTypeFilter(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    typeFilter === tab.id
                      ? 'bg-white text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[#090a0f] border border-white/10 rounded-xl px-3 py-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs text-slate-200 font-semibold focus:outline-hidden cursor-pointer"
                >
                  <option value="relevance" className="bg-[#12141e] text-white">Relevance</option>
                  <option value="match" className="bg-[#12141e] text-white">Highest Match</option>
                  <option value="rating" className="bg-[#12141e] text-white">Top Rated</option>
                  <option value="newest" className="bg-[#12141e] text-white">Newest First</option>
                </select>
              </div>
            </div>
          </div>

          {/* Genre Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {MOCK_GENRES.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  selectedGenre === genre
                    ? 'bg-white text-slate-950 font-bold'
                    : 'bg-[#090a0f] text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <div>
            Found <strong className="text-white">{searchResults.length}</strong> titles
            {query && <span> for "<strong className="text-cyan-400">{query}</strong>"</span>}
          </div>
          {(query || typeFilter !== 'all' || selectedGenre !== 'All') && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-slate-300 hover:text-white font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>

        {/* 3. 100% LANDSCAPE RESULTS GRID */}
        {searchResults.length === 0 ? (
          <EmptyState
            icon={<Search className="w-10 h-10 text-slate-400" />}
            title="No Matching Titles Found"
            description="Try searching with different keywords, exploring popular genres, or resetting your filter criteria."
            actionText="Reset All Filters"
            onAction={handleResetFilters}
            className="py-16"
          />
        ) : (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            {searchResults.map((item) => (
              <div
                key={item.id}
                className="w-[8rem] sm:w-[9.3rem] md:w-[10.6rem] lg:w-[12rem] xl:w-[13.3rem] 2xl:w-[14rem] max-w-[85vw] shrink-0"
              >
                <ContentCard media={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
