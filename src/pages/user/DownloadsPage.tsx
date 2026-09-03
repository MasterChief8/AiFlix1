import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { ContentCard } from '../../components/streaming/ContentCard';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { DownloadItem } from '../../types';
import { 
  Download, 
  Trash2, 
  HardDrive, 
  Wifi, 
  CheckCircle2, 
  Plus, 
  Settings,
  FolderDown
} from 'lucide-react';

export const DownloadsPage: React.FC = () => {
  const navigate = useNavigate();
  const { downloads, removeDownload, addDownload } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [showSmartDownloadSettings, setShowSmartDownloadSettings] = useState<boolean>(false);
  const [showAddDownloadModal, setShowAddDownloadModal] = useState<boolean>(false);
  const [downloadQuality, setDownloadQuality] = useState<DownloadItem['quality']>('4K UHD');
  const [wifiOnly, setWifiOnly] = useState<boolean>(true);
  const [autoDeleteWatched, setAutoDeleteWatched] = useState<boolean>(true);

  // Storage calculations
  const totalStorageBytes = 64 * 1024 * 1024 * 1024; // 64 GB
  const usedDownloadsBytes = useMemo(() => {
    return downloads.reduce((acc, d) => acc + (d.sizeBytes || 1800000000), 0);
  }, [downloads]);

  const usedOtherBytes = 18 * 1024 * 1024 * 1024; // 18 GB System & Apps
  const freeBytes = Math.max(0, totalStorageBytes - usedDownloadsBytes - usedOtherBytes);

  const usedDownloadsGB = (usedDownloadsBytes / (1024 * 1024 * 1024)).toFixed(1);
  const usedOtherGB = (usedOtherBytes / (1024 * 1024 * 1024)).toFixed(1);
  const freeGB = (freeBytes / (1024 * 1024 * 1024)).toFixed(1);

  const downloadsPercent = Math.min(100, Math.round((usedDownloadsBytes / totalStorageBytes) * 100));
  const otherPercent = Math.min(100, Math.round((usedOtherBytes / totalStorageBytes) * 100));

  const handleDeleteDownload = (id: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeDownload(id);
    addToast({
      title: 'Download Removed',
      description: `"${title}" has been deleted from offline storage.`,
      type: 'info'
    });
  };

  const handleStartQuickDownload = (media: typeof MOCK_MEDIA_ITEMS[0]) => {
    addDownload(media, downloadQuality);
    setShowAddDownloadModal(false);
    addToast({
      title: 'Download Queued',
      description: `"${media.title}" is now downloading in ${downloadQuality} quality.`,
      type: 'success'
    });
  };

  return (
    <div className="min-h-screen bg-[#06070a] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & STORAGE METER */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-white/10 border border-white/15 text-cyan-400">
                <Download className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                  Offline Downloads
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-300 text-xs font-mono font-bold">
                    {downloads.length} {downloads.length === 1 ? 'Title' : 'Titles'}
                  </span>
                </h1>
                <p className="text-xs text-slate-400">
                  Stream your favorite movies and series anywhere without an internet connection
                </p>
              </div>
            </div>

            {/* Top Action Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowSmartDownloadSettings(true)}
                leftIcon={<Settings className="w-4 h-4" />}
                className="flex-1 sm:flex-initial justify-center"
              >
                Download Settings
              </Button>

              <Button
                size="sm"
                variant="primary"
                onClick={() => setShowAddDownloadModal(true)}
                leftIcon={<Plus className="w-4 h-4" />}
                className="flex-1 sm:flex-initial justify-center font-bold"
              >
                Download New Title
              </Button>
            </div>
          </div>

          {/* STORAGE GAUGE BAR */}
          <div className="p-4 rounded-2xl bg-[#090a0f] border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-white">Local Device Storage:</span>
                <span className="font-mono text-cyan-300">{usedDownloadsGB} GB of 64 GB used</span>
              </div>

              <div className="flex items-center gap-4 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="text-slate-300">AIPHLIX ({usedDownloadsGB} GB)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="text-slate-400">System & Apps ({usedOtherGB} GB)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="text-slate-500">Free ({freeGB} GB)</span>
                </div>
              </div>
            </div>

            {/* Visual Storage Meter */}
            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden flex p-0.5 border border-white/10">
              <div
                className="h-full bg-cyan-400 rounded-l-full transition-all duration-500"
                style={{ width: `${downloadsPercent}%` }}
                title={`AIPHLIX Downloads: ${usedDownloadsGB} GB`}
              />
              <div
                className="h-full bg-white/30 transition-all duration-500"
                style={{ width: `${otherPercent}%` }}
                title={`System & Other Apps: ${usedOtherGB} GB`}
              />
            </div>
          </div>
        </div>

        {/* 2. DOWNLOADED TITLES CARDS (Exact same size as Home tab) */}
        {downloads.length === 0 ? (
          <div className="py-20 bg-[#12141e]/50 rounded-3xl border border-white/10">
            <EmptyState
              icon={<FolderDown className="w-12 h-12 text-slate-400" />}
              title="No Offline Downloads"
              description="You haven't downloaded any titles yet. Download titles to watch offline during flights or commutes."
              actionText="Browse Catalog to Download"
              onAction={() => setShowAddDownloadModal(true)}
            />
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            {downloads.map((item) => {
              const media = MOCK_MEDIA_ITEMS.find((m) => m.id === item.mediaId) || {
                id: item.mediaId,
                title: item.title,
                type: 'movie',
                genre: ['Action & Adventure'],
                tags: ['Offline Ready'],
                releaseYear: 2024,
                contentRating: 'PG-13',
                matchPercentage: 98,
                ratingScore: 4.8,
                totalRatingsCount: 10000,
                backdropUrl: item.landscapePosterUrl || item.posterUrl,
                landscapePosterUrl: item.landscapePosterUrl || item.posterUrl,
                posterUrl: item.posterUrl,
                videoUrl: '',
                trailerUrl: '',
                director: 'AIPHLIX',
                studio: 'AIPHLIX Studios',
                audioFormats: ['5.1 Surround'],
                videoFormats: [item.quality || '4K UHD'],
                aspectRatio: '16:9',
                views: 100000,
                likes: 10000,
                cast: []
              };

              return (
                <div
                  key={item.id}
                  className="group relative w-[8rem] sm:w-[9.3rem] md:w-[10.6rem] lg:w-[12rem] xl:w-[13.3rem] 2xl:w-[14rem] max-w-[85vw] shrink-0"
                >
                  <ContentCard media={media as any} />

                  {/* Offline Ready Badge Overlay */}
                  <div className="absolute top-2 left-2 z-10 pointer-events-none">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#06070a]/90 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold shadow-md">
                      <CheckCircle2 className="w-2.5 h-2.5" /> Offline ({item.quality || '1080p'})
                    </span>
                  </div>

                  {/* Delete Download Button on Hover */}
                  <button
                    onClick={(e) => handleDeleteDownload(item.id, item.title, e)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-[#06070a]/90 hover:bg-rose-600 text-white/80 hover:text-white opacity-0 group-hover:opacity-100 transition-all z-20 cursor-pointer shadow-md border border-white/15"
                    title="Delete Download"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL 1: SMART DOWNLOAD SETTINGS */}
      <Modal
        isOpen={showSmartDownloadSettings}
        onClose={() => setShowSmartDownloadSettings(false)}
        title="Offline Download Preferences"
        maxWidth="md"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Default Download Quality</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDownloadQuality('1080p')}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                  downloadQuality === '1080p'
                    ? 'bg-white text-slate-950 border-white shadow-md'
                    : 'bg-[#090a0f] border-white/10 text-slate-400'
                }`}
              >
                <div>1080p Full HD</div>
                <div className="text-[10px] text-slate-500 font-normal mt-0.5">~1.8 GB per film</div>
              </button>

              <button
                type="button"
                onClick={() => setDownloadQuality('4K UHD')}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                  downloadQuality === '4K UHD'
                    ? 'bg-white text-slate-950 border-white shadow-md'
                    : 'bg-[#090a0f] border-white/10 text-slate-400'
                }`}
              >
                <div>4K Ultra HD</div>
                <div className="text-[10px] text-slate-500 font-normal mt-0.5">~4.5 GB per film</div>
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#090a0f] border border-white/10 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5 text-cyan-400" /> Download Over Wi-Fi Only
                </div>
                <div className="text-[11px] text-slate-400">Prevents heavy cellular mobile data usage.</div>
              </div>
              <input
                type="checkbox"
                checked={wifiOnly}
                onChange={(e) => setWifiOnly(e.target.checked)}
                className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#090a0f] border border-white/10 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-white">Auto-Delete Finished Episodes</div>
                <div className="text-[11px] text-slate-400">Automatically purges watched series episodes to free disk space.</div>
              </div>
              <input
                type="checkbox"
                checked={autoDeleteWatched}
                onChange={(e) => setAutoDeleteWatched(e.target.checked)}
                className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
              />
            </label>
          </div>

          <Button
            size="md"
            variant="primary"
            onClick={() => {
              setShowSmartDownloadSettings(false);
              addToast({ title: 'Preferences Saved', description: 'Offline download settings synchronized.', type: 'success' });
            }}
            className="w-full justify-center font-bold"
          >
            Save Download Settings
          </Button>
        </div>
      </Modal>

      {/* MODAL 2: ADD NEW DOWNLOAD SELECTOR */}
      <Modal
        isOpen={showAddDownloadModal}
        onClose={() => setShowAddDownloadModal(false)}
        title="Download Production for Offline Viewing"
        maxWidth="lg"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-400">
            Select a film or web series to download to your local device in <strong className="text-cyan-400">{downloadQuality}</strong>:
          </p>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {MOCK_MEDIA_ITEMS.slice(0, 8).map((media) => (
              <div
                key={media.id}
                onClick={() => handleStartQuickDownload(media)}
                className="p-3 rounded-2xl bg-[#090a0f] border border-white/10 hover:border-white/30 transition-all cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={media.landscapePosterUrl || media.posterUrl}
                    alt={media.title}
                    className="w-16 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <h5 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                      {media.title}
                    </h5>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="capitalize">{media.type}</span>
                      <span>•</span>
                      <span>{media.duration}</span>
                      <span>•</span>
                      <span className="text-cyan-400 font-mono">{media.videoFormats?.[0] || '4K UHD'}</span>
                    </div>
                  </div>
                </div>

                <Button
                  size="xs"
                  variant="outline"
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                  className="shrink-0"
                >
                  Download
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};
