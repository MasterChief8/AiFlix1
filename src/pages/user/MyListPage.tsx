import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { ContentCard } from '../../components/streaming/ContentCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Heart, 
  Trash2, 
  Sparkles, 
  Search, 
  Filter, 
  Film, 
  Tv, 
  ArrowUpDown, 
  SlidersHorizontal,
  Plus
} from 'lucide-react';

export const MyListPage: React.FC = () => {
  const navigate = useNavigate();
  const { myListIds, removeFromMyList } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<'all' | 'movie' | 'series' | 'ai_original'>('all');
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
        if (selectedFormat === 'ai_original' && !item.isAiOriginal) return false;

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
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & SUMMARY */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2">
                  My Watchlist
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-950 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold">
                    {savedItems.length} Titles
                  </span>
                </h1>
                <p className="text-xs text-slate-400">
                  Your personalized library of saved AI movies, web series, and indie productions
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {savedItems.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleClearAll}
                leftIcon={<Trash2 className="w-4 h-4 text-slate-400 hover:text-rose-400" />}
                className="flex-1 sm:flex-initial justify-center"
              >
                Clear Entire List
              </Button>
            )}

            <Button
              size="sm"
              variant="cyan"
              onClick={() => navigate('/movies')}
              leftIcon={<Plus className="w-4 h-4" />}
              className="flex-1 sm:flex-initial justify-center font-bold"
            >
              Browse Catalog
            </Button>
          </div>
        </div>

        {/* 2. SEARCH & FILTER TOOLBAR */}
        {savedItems.length > 0 && (
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0e1224]/70 border border-purple-500/20">
            {/* Format Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                { id: 'all', label: 'All Formats', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                { id: 'movie', label: 'Movies Only', icon: <Film className="w-3.5 h-3.5" /> },
                { id: 'series', label: 'Web Series', icon: <Tv className="w-3.5 h-3.5" /> },
                { id: 'ai_original', label: 'AI Originals', icon: <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> }
              ].map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setSelectedFormat(fmt.id as any)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    selectedFormat === fmt.id
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-[#080a14] border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {fmt.icon}
                  <span>{fmt.label}</span>
                </button>
              ))}
            </div>

            {/* Search Input & Sort Dropdown */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter saved titles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#080a14] border border-purple-500/25 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl bg-[#080a14] border border-purple-500/25 text-xs text-slate-300 font-semibold focus:outline-hidden cursor-pointer"
              >
                <option value="recent">Recently Added</option>
                <option value="match">Highest Match %</option>
                <option value="rating">Top Rated</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>
        )}

        {/* 3. SAVED TITLES GRID */}
        {filteredItems.length === 0 ? (
          <div className="py-20 bg-[#0e1224]/40 rounded-3xl border border-purple-500/20">
            <EmptyState
              icon={<Heart className="w-12 h-12 text-purple-400" />}
              title="Your Watchlist is Empty"
              description={
                savedItems.length === 0
                  ? "You haven't saved any AI movies or web series yet. Explore the generative catalog and bookmark titles for later."
                  : "No saved titles match your search filter."
              }
              actionText="Discover AI Cinema"
              onAction={() => navigate('/movies')}
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="relative group">
                <ContentCard
                  media={item}
                  aspect="portrait"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
