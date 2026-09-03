import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { ContentCard } from '../../components/streaming/ContentCard';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Bookmark, 
  Trash2, 
  Search, 
  Film, 
  Tv, 
  SlidersHorizontal,
  Plus
} from 'lucide-react';

export const MyListPage: React.FC = () => {
  const navigate = useNavigate();
  const { myListIds, removeFromMyList } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<'all' | 'movie' | 'series'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'match' | 'rating' | 'title'>('recent');

  // Resolve saved items from mock data
  const savedItems = useMemo(() => {
    return myListIds
      .map((id) => MOCK_MEDIA_ITEMS.find((m) => m.id === id))
      .filter((item): item is typeof MOCK_MEDIA_ITEMS[0] => item !== undefined);
  }, [myListIds]);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return savedItems
      .filter((item) => {
        // Format filter
        if (selectedFormat === 'movie' && item.type !== 'movie') return false;
        if (selectedFormat === 'series' && item.type !== 'series') return false;

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.genre.some((g) => g.toLowerCase().includes(q))
          );
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'match') return (b.matchPercentage || 95) - (a.matchPercentage || 95);
        if (sortBy === 'rating') return (b.ratingScore || 4.5) - (a.ratingScore || 4.5);
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return 0; // 'recent' retains watchlist order
      });
  }, [savedItems, selectedFormat, searchQuery, sortBy]);

  const handleClearAll = () => {
    savedItems.forEach((item) => removeFromMyList(item.id));
    addToast({
      title: 'Watchlist Cleared',
      description: 'All saved titles have been removed.',
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & SUMMARY */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-white/10 text-cyan-400 border border-white/15">
                <Bookmark className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                  My Watchlist
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-300 text-xs font-mono font-bold">
                    {savedItems.length} Titles
                  </span>
                </h1>
                <p className="text-xs text-slate-400">
                  Your personalized library of saved movies and series on AIPHLIX
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {savedItems.length > 0 && (
              <button
                onClick={handleClearAll}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-400 hover:text-white hover:bg-rose-950/40 border border-rose-500/20 transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Watchlist</span>
              </button>
            )}
            <Button
              size="sm"
              variant="primary"
              onClick={() => navigate('/movies')}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Browse Catalog
            </Button>
          </div>
        </div>

        {/* 2. FILTER & SEARCH CONTROLS */}
        {savedItems.length > 0 && (
          <div className="p-4 rounded-2xl bg-[#12141e] border border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search saved titles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
              />
            </div>

            <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap justify-between md:justify-end">
              {/* Format Filter Tabs */}
              <div className="flex items-center gap-1 bg-[#090a0f] p-1 rounded-xl border border-white/10">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'movie', label: 'Movies' },
                  { id: 'series', label: 'Series' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedFormat(tab.id as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      selectedFormat === tab.id
                        ? 'bg-white text-slate-950 font-bold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-1.5 bg-[#090a0f] border border-white/10 rounded-xl px-2.5 py-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs text-slate-200 font-semibold focus:outline-hidden cursor-pointer"
                >
                  <option value="recent" className="bg-[#12141e] text-white">Recently Added</option>
                  <option value="match" className="bg-[#12141e] text-white">Highest Match %</option>
                  <option value="rating" className="bg-[#12141e] text-white">Top Rated</option>
                  <option value="title" className="bg-[#12141e] text-white">Title (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 3. 100% LANDSCAPE SAVED TITLES GRID */}
        {savedItems.length === 0 ? (
          <EmptyState
            icon={<Bookmark className="w-12 h-12 text-slate-400" />}
            title="Your Watchlist is Empty"
            description="Explore our library of blockbuster movies and TV series, then click the '+' icon on any title to save it for later."
            actionText="Discover Movies & Series"
            onAction={() => navigate('/movies')}
            className="py-20"
          />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            icon={<Search className="w-10 h-10 text-slate-400" />}
            title="No Saved Titles Match"
            description="We couldn't find any saved titles matching your active filter criteria."
            actionText="Clear Filters"
            onAction={() => {
              setSearchQuery('');
              setSelectedFormat('all');
            }}
            className="py-16"
          />
        ) : (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            {filteredItems.map((item) => (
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
