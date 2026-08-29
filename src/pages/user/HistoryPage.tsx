import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Clock, 
  Play, 
  Trash2, 
  Sparkles, 
  Search, 
  Film, 
  Tv, 
  RotateCcw, 
  Info, 
  AlertCircle,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { watchHistory, removeFromHistory, clearHistory } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<'all' | 'movie' | 'series'>('all');
  const [showClearModal, setShowClearModal] = useState<boolean>(false);

  // Map history items with full media details
  const historyWithDetails = useMemo(() => {
    return watchHistory
      .map((item) => {
        const media = MOCK_MEDIA_ITEMS.find((m) => m.id === item.mediaId);
        if (!media) return null;
        return {
          ...item,
          media
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [watchHistory]);

  // Filter history
  const filteredHistory = useMemo(() => {
    return historyWithDetails.filter((item) => {
      // Format filter
      if (selectedFormat === 'movie' && item.media.type !== 'movie') return false;
      if (selectedFormat === 'series' && item.media.type !== 'series') return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.media.title.toLowerCase().includes(q) ||
          item.media.description.toLowerCase().includes(q) ||
          item.media.genre.some((g) => g.toLowerCase().includes(q))
        );
      }

      return true;
    });
  }, [historyWithDetails, selectedFormat, searchQuery]);

  const handleClearAll = () => {
    clearHistory();
    setShowClearModal(false);
    addToast({
      title: 'Watch History Purged',
      description: 'Your watch history record has been cleared.',
      type: 'info'
    });
  };

  const handleRemoveSingle = (mediaId: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeFromHistory(mediaId);
    addToast({
      title: 'Removed from History',
      description: `"${title}" was removed from your history.`,
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & BULK ACTIONS */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-purple-950/80 border border-purple-500/30 text-purple-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2">
                  Watch History
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-950 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold">
                    {historyWithDetails.length} Titles
                  </span>
                </h1>
                <p className="text-xs text-slate-400">
                  Pick up right where you left off across all AI movies and episodic series
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {historyWithDetails.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowClearModal(true)}
                leftIcon={<Trash2 className="w-4 h-4 text-slate-400 hover:text-rose-400" />}
                className="flex-1 sm:flex-initial justify-center"
              >
                Clear History
              </Button>
            )}

            <Button
              size="sm"
              variant="cyan"
              onClick={() => navigate('/movies')}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="flex-1 sm:flex-initial justify-center font-bold"
            >
              Explore AI Movies
            </Button>
          </div>
        </div>

        {/* 2. SEARCH & FORMAT FILTER BAR */}
        {historyWithDetails.length > 0 && (
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0e1224]/70 border border-purple-500/20">
            {/* Format Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                { id: 'all', label: 'All Formats' },
                { id: 'movie', label: 'Movies Only', icon: <Film className="w-3.5 h-3.5" /> },
                { id: 'series', label: 'Web Series', icon: <Tv className="w-3.5 h-3.5" /> }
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

            {/* Search Filter */}
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search history by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#080a14] border border-purple-500/25 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
              />
            </div>
          </div>
        )}

        {/* 3. WATCH HISTORY CARDS LIST */}
        {filteredHistory.length === 0 ? (
          <div className="py-20 bg-[#0e1224]/40 rounded-3xl border border-purple-500/20">
            <EmptyState
              icon={<Clock className="w-12 h-12 text-purple-400" />}
              title="No Watch History Found"
              description={
                historyWithDetails.length === 0
                  ? "You haven't watched any AI productions yet. Start streaming your first title now!"
                  : "No watch history matches your search filter."
              }
              actionText="Discover AI Cinema"
              onAction={() => navigate('/movies')}
            />
          </div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item) => {
              const resumeUrl = item.lastWatchedEpisodeId
                ? `/watch/${item.media.id}?ep=${item.lastWatchedEpisodeId}`
                : `/watch/${item.media.id}`;
              const progressPct = item.percentage || Math.round((item.progressSeconds / (item.totalSeconds || 1800)) * 100);
              const resumeMinutes = Math.round(item.progressSeconds / 60);

              return (
                <div
                  key={item.mediaId}
                  onClick={() => navigate(resumeUrl)}
                  className="group relative p-4 sm:p-5 rounded-3xl bg-[#0e1224]/90 hover:bg-[#12162c] border border-purple-500/20 hover:border-cyan-400 transition-all duration-300 cursor-pointer shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
                >
                  {/* Left Thumbnail & Info */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 w-full md:w-auto flex-1 min-w-0">
                    {/* Thumbnail with Progress Bar */}
                    <div className="relative w-full sm:w-56 md:w-64 aspect-video rounded-2xl overflow-hidden bg-slate-900 shrink-0 border border-purple-500/30">
                      <img
                        src={item.media.backdropUrl || item.media.posterUrl}
                        alt={item.media.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Play Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <div className="p-3 rounded-full bg-cyan-400 text-slate-950 shadow-xl shadow-cyan-950 transform scale-90 group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current" />
                        </div>
                      </div>

                      {/* Bottom Progress Bar */}
                      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-slate-950/80">
                        <div
                          className="h-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-400 shadow-[0_0_8px_#00f0ff]"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Metadata & Progress Details */}
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {item.media.isAiOriginal && (
                          <Badge variant="cyan" size="xs">
                            <Sparkles className="w-2.5 h-2.5 mr-1" /> AI Original
                          </Badge>
                        )}
                        <Badge variant="purple" size="xs">
                          {item.media.type === 'movie' ? 'Movie' : 'Web Series'}
                        </Badge>
                        <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {item.lastWatchedAt || 'Recently'}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {item.media.title}
                      </h3>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-normal">
                        {item.media.description}
                      </p>

                      {/* Resume Indicator */}
                      <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-cyan-400">
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Resume at {resumeMinutes} min ({progressPct}% watched)</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Action Cluster */}
                  <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                    <Button
                      size="sm"
                      variant="cyan"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(resumeUrl);
                      }}
                      className="font-bold shadow-lg shadow-cyan-950/60"
                      leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
                    >
                      Resume
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(item.media.type === 'movie' ? `/movie/${item.media.id}` : `/series/${item.media.id}`);
                      }}
                      leftIcon={<Info className="w-3.5 h-3.5" />}
                    >
                      Details
                    </Button>

                    <button
                      onClick={(e) => handleRemoveSingle(item.mediaId, item.media.title, e)}
                      className="p-2.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Remove from Watch History"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CLEAR HISTORY CONFIRMATION MODAL */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="Clear Watch History Confirmation"
        maxWidth="md"
      >
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-500 flex items-center justify-center mx-auto text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-bold text-white">Clear entire viewing history?</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              This will remove all resume progress and playback timestamps across all your connected devices.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button
              size="md"
              variant="outline"
              onClick={() => setShowClearModal(false)}
              className="flex-1 justify-center"
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="danger"
              onClick={handleClearAll}
              className="flex-1 justify-center font-bold"
            >
              Clear All History
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

