import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { ContentCard } from '../../components/streaming/ContentCard';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Clock, 
  Trash2, 
  Search, 
  X,
  History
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
      .map((entry) => {
        const media = MOCK_MEDIA_ITEMS.find((m) => m.id === entry.mediaId);
        return media ? { ...entry, media } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [watchHistory]);

  // Filtered History Items
  const filteredHistory = useMemo(() => {
    return historyWithDetails.filter((item) => {
      // Format filter
      if (selectedFormat !== 'all' && item.media.type !== selectedFormat) {
        return false;
      }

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
      title: 'Watch History Cleared',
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
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & ACTIONS */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-white/10 text-cyan-400 border border-white/15">
                <History className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                  Watch History
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-300 text-xs font-mono font-bold">
                    {historyWithDetails.length} {historyWithDetails.length === 1 ? 'Title' : 'Titles'}
                  </span>
                </h1>
                <p className="text-xs text-slate-400">
                  Pick up right where you left off across all your devices
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {historyWithDetails.length > 0 && (
              <button
                onClick={() => setShowClearModal(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-400 hover:text-white hover:bg-rose-950/40 border border-rose-500/20 transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}
            <Button
              size="sm"
              variant="primary"
              onClick={() => navigate('/movies')}
            >
              Browse Catalog
            </Button>
          </div>
        </div>

        {/* 2. FILTER & SEARCH CONTROLS */}
        {historyWithDetails.length > 0 && (
          <div className="p-4 rounded-2xl bg-[#12141e] border border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search watch history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
              />
            </div>

            <div className="flex items-center gap-1 bg-[#090a0f] p-1 rounded-xl border border-white/10 self-end sm:self-auto">
              {[
                { id: 'all', label: 'All History' },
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
          </div>
        )}

        {/* 3. HISTORY LIST CARDS (Identical Card Size to Home Tab) */}
        {historyWithDetails.length === 0 ? (
          <EmptyState
            icon={<Clock className="w-12 h-12 text-slate-400" />}
            title="No Watch History"
            description="You haven't watched any movies or series on AIPHLIX yet. Start exploring our entertainment catalog!"
            actionText="Start Watching"
            onAction={() => navigate('/')}
            className="py-20"
          />
        ) : filteredHistory.length === 0 ? (
          <EmptyState
            icon={<Search className="w-10 h-10 text-slate-400" />}
            title="No History Found"
            description="No items match your active search or filter criteria."
            actionText="Clear Search"
            onAction={() => {
              setSearchQuery('');
              setSelectedFormat('all');
            }}
            className="py-16"
          />
        ) : (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            {filteredHistory.map((item) => {
              const progressPct = item.percentage || Math.round((item.progressSeconds / item.totalSeconds) * 100);

              return (
                <div
                  key={item.mediaId}
                  className="group relative w-[8rem] sm:w-[9.3rem] md:w-[10.6rem] lg:w-[12rem] xl:w-[13.3rem] 2xl:w-[14rem] max-w-[85vw] shrink-0"
                >
                  {/* ContentCard matches Home tab dimensions, 16:9 ratio, and hover expander */}
                  <ContentCard media={item.media} />

                  {/* Progress Bar Overlay at Bottom of Card */}
                  <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/80 rounded-b-xl sm:rounded-b-2xl overflow-hidden z-10 pointer-events-none">
                    <div
                      className="h-full bg-cyan-400"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  {/* Remove from History hover button */}
                  <button
                    onClick={(e) => handleRemoveSingle(item.mediaId, item.media.title, e)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-[#06070a]/90 hover:bg-rose-600 text-white/80 hover:text-white opacity-0 group-hover:opacity-100 transition-all z-20 cursor-pointer shadow-md border border-white/15"
                    title="Remove from Watch History"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* CLEAR ALL CONFIRMATION MODAL */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="Clear Watch History?"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-slate-300">
            Are you sure you want to clear your entire watch history? This will reset playback progress on all your devices.
          </p>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowClearModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleClearAll}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold"
            >
              Yes, Clear All
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
