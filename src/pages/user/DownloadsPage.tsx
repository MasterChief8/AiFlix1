import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { DownloadItem } from '../../types';
import { 
  Download, 
  Play, 
  Trash2, 
  HardDrive, 
  Wifi, 
  CheckCircle2, 
  Sparkles, 
  Plus, 
  Film, 
  Tv, 
  AlertCircle,
  Clock,
  Settings,
  FolderDown
} from 'lucide-react';

export const DownloadsPage: React.FC = () => {
  const navigate = useNavigate();
  const { downloads, removeDownload, addDownload } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [showSmartDownloadSettings, setShowSmartDownloadSettings] = useState<boolean>(false);
  const [showAddDownloadModal, setShowAddDownloadModal] = useState<boolean>(false);
  const [downloadQuality, setDownloadQuality] = useState<DownloadItem['quality']>('4K');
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
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP HEADER & STORAGE METER */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400">
                <Download className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2">
                  Offline Downloads
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                    {downloads.length} {downloads.length === 1 ? 'Title' : 'Titles'}
                  </span>
                </h1>
                <p className="text-xs text-slate-400">
                  Stream high-definition AI cinema anywhere without an internet connection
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
                variant="cyan"
                onClick={() => setShowAddDownloadModal(true)}
                leftIcon={<Plus className="w-4 h-4" />}
                className="flex-1 sm:flex-initial justify-center font-bold"
              >
                Download New Title
              </Button>
            </div>
          </div>

          {/* STORAGE GAUGE BAR */}
          <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-white">Local Device Storage:</span>
                <span className="font-mono text-cyan-300">{usedDownloadsGB} GB of 64 GB used</span>
              </div>

              <div className="flex items-center gap-4 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff]" />
                  <span className="text-slate-300">AIflix ({usedDownloadsGB} GB)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                  <span className="text-slate-400">System & Apps ({usedOtherGB} GB)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="text-slate-500">Free ({freeGB} GB)</span>
                </div>
              </div>
            </div>

            {/* Visual Multi-Color Storage Meter */}
            <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex p-0.5 border border-purple-500/20">
              <div
                className="h-full bg-cyan-400 rounded-l-full shadow-[0_0_8px_#00f0ff] transition-all duration-500"
                style={{ width: `${downloadsPercent}%` }}
                title={`AIflix Downloads: ${usedDownloadsGB} GB`}
              />
              <div
                className="h-full bg-purple-600 transition-all duration-500"
                style={{ width: `${otherPercent}%` }}
                title={`System & Other Apps: ${usedOtherGB} GB`}
              />
            </div>
          </div>
        </div>

        {/* 2. DOWNLOADED TITLES LIST / GRID */}
        {downloads.length === 0 ? (
          <div className="py-20 bg-[#0e1224]/40 rounded-3xl border border-purple-500/20">
            <EmptyState
              icon={<FolderDown className="w-12 h-12 text-purple-400" />}
              title="No Offline Downloads"
              description="You haven't downloaded any AI cinema yet. Download titles to watch offline during flights or commutes."
              actionText="Browse AI Catalog to Download"
              onAction={() => setShowAddDownloadModal(true)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {downloads.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/watch/${item.mediaId}`)}
                className="group relative p-4 rounded-3xl bg-[#0e1224]/90 hover:bg-[#12162c] border border-purple-500/20 hover:border-cyan-400 transition-all duration-300 cursor-pointer shadow-xl flex flex-col justify-between space-y-4"
              >
                {/* Thumbnail Header */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-purple-500/30">
                  <img
                    src={item.posterUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Offline Ready Badge */}
                  <div className="absolute top-2.5 left-2.5">
                    <Badge variant="green" size="xs">
                      <CheckCircle2 className="w-2.5 h-2.5 mr-1" /> Offline Ready
                    </Badge>
                  </div>

                  {/* Quality Badge */}
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-mono font-bold text-cyan-300 border border-cyan-500/30">
                    {item.quality}
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="p-3 rounded-full bg-cyan-400 text-slate-950 shadow-xl shadow-cyan-950 transform scale-90 group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-white group-hover:text-cyan-300 transition-colors truncate">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span className="text-slate-300 font-semibold">{item.sizeFormatted}</span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Expires in {item.expiresInDays || 30} days
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-purple-500/10">
                  <Button
                    size="sm"
                    variant="cyan"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/watch/${item.mediaId}`);
                    }}
                    className="flex-1 justify-center font-bold"
                    leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
                  >
                    Play Offline
                  </Button>

                  <button
                    onClick={(e) => handleDeleteDownload(item.id, item.title, e)}
                    className="p-2.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Delete Download"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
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
                    ? 'bg-purple-600 text-white border-cyan-400 shadow-md'
                    : 'bg-[#080a14] border-purple-500/20 text-slate-400'
                }`}
              >
                <div>1080p Full HD</div>
                <div className="text-[10px] text-slate-400 font-normal mt-0.5">~1.8 GB per film</div>
              </button>

              <button
                type="button"
                onClick={() => setDownloadQuality('4K')}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                  downloadQuality === '4K'
                    ? 'bg-purple-600 text-white border-cyan-400 shadow-md'
                    : 'bg-[#080a14] border-purple-500/20 text-slate-400'
                }`}
              >
                <div>4K Ultra HD</div>
                <div className="text-[10px] text-cyan-300 font-normal mt-0.5">~4.5 GB per film</div>
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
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

            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 cursor-pointer">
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
            variant="cyan"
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
        title="Download AI Production for Offline Viewing"
        maxWidth="lg"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-400">
            Select an AI film or web series to download to your local device in <strong className="text-cyan-400">{downloadQuality}</strong>:
          </p>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {MOCK_MEDIA_ITEMS.slice(0, 8).map((media) => (
              <div
                key={media.id}
                onClick={() => handleStartQuickDownload(media)}
                className="p-3 rounded-2xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 transition-all cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={media.posterUrl}
                    alt={media.title}
                    className="w-12 h-16 rounded-xl object-cover shrink-0"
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
                      <span className="text-purple-300 font-mono">{media.aiModelUsed.split('+')[0]}</span>
                    </div>
                  </div>
                </div>

                <Button
                  size="xs"
                  variant="outline"
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                  className="shrink-0 group-hover:border-cyan-400 group-hover:text-cyan-400"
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

