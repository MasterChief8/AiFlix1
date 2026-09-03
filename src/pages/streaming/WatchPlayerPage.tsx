import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Badge } from '../../components/common/Badge';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  ArrowLeft, 
  Settings, 
  Subtitles, 
  SkipForward, 
  Layers, 
  Sparkles, 
  Check, 
  PictureInPicture
} from 'lucide-react';

const AUDIO_TRACKS = [
  { id: 'en-atmos', label: 'English [Original] — Dolby Atmos 5.1' },
  { id: 'en-stereo', label: 'English — Stereo 2.0' },
  { id: 'es-51', label: 'Spanish (Latinoamérica) — 5.1' },
  { id: 'fr-51', label: 'French — 5.1 Surround' },
  { id: 'ja-51', label: 'Japanese — 5.1 Surround' },
  { id: 'commentary', label: 'Director & Cast Audio Commentary' }
];

const SUBTITLE_TRACKS = [
  { id: 'off', label: 'Off' },
  { id: 'en', label: 'English (CC)' },
  { id: 'ja', label: 'Japanese' },
  { id: 'es', label: 'Spanish' },
  { id: 'fr', label: 'French' },
  { id: 'de', label: 'German' }
];

const QUALITY_OPTIONS = [
  { id: 'auto', label: 'Auto (4K Ultra HD - 60 FPS)' },
  { id: '1080p', label: '1080p (Full HD - 60 FPS)' },
  { id: '720p', label: '720p (HD - Data Saver)' }
];

const SPEED_OPTIONS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

export const WatchPlayerPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const episodeParam = searchParams.get('ep');
  const navigate = useNavigate();

  const { updateWatchProgress, getMediaHistory } = useWatchlistStore();
  const { addToast } = useToastStore();

  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<number | null>(null);

  // Find media item
  const media = useMemo(() => {
    return MOCK_MEDIA_ITEMS.find((m) => m.id === id) || MOCK_MEDIA_ITEMS[0];
  }, [id]);

  // If series, determine active episode
  const allEpisodes = useMemo(() => {
    if (media.type !== 'series' || !media.seasons) return [];
    return media.seasons.flatMap((s) => s.episodes || []);
  }, [media]);

  const currentEpisode = useMemo(() => {
    if (allEpisodes.length === 0) return null;
    if (episodeParam) {
      const found = allEpisodes.find((e) => e.id === episodeParam);
      if (found) return found;
    }
    return allEpisodes[0];
  }, [allEpisodes, episodeParam]);

  // Video State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [selectedQuality, setSelectedQuality] = useState<string>('auto');
  const [selectedAudio, setSelectedAudio] = useState<string>('en-neural');
  const [selectedSubtitle, setSelectedSubtitle] = useState<string>('en');

  // UI Panels
  const [showControls, setShowControls] = useState<boolean>(true);
  const [showSettingsMenu, setShowSettingsMenu] = useState<boolean>(false);
  const [showAudioSubMenu, setShowAudioSubMenu] = useState<boolean>(false);
  const [showEpisodeDrawer, setShowEpisodeDrawer] = useState<boolean>(false);
  const [isHoveringTimeline, setIsHoveringTimeline] = useState<boolean>(false);
  const [hoverTime, setHoverTime] = useState<number>(0);
  const [hoverPosition, setHoverPosition] = useState<number>(0);

  // Resume position from history
  useEffect(() => {
    const saved = getMediaHistory(media.id);
    if (saved && saved.progressSeconds && videoRef.current) {
      if (saved.progressSeconds > 10) {
        videoRef.current.currentTime = saved.progressSeconds;
      }
    }
  }, [media.id, getMediaHistory]);

  // Auto-hide controls timer
  const resetControlsTimer = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      window.clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying && !showSettingsMenu && !showAudioSubMenu && !showEpisodeDrawer) {
      controlsTimeoutRef.current = window.setTimeout(() => {
        setShowControls(false);
      }, 3200);
    }
  };

  const handleMouseMove = () => {
    resetControlsTimer();
  };

  // Play / Pause Toggle
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(console.error);
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    resetControlsTimer();
  };

  // Skip time forward / backward
  const handleSkip = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + seconds));
    resetControlsTimer();
  };

  // Volume Changes
  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
      setIsMuted(newVol === 0);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      videoRef.current.volume = volume || 0.8;
      setIsMuted(false);
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  // Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(console.error);
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(console.error);
    }
  };

  // Picture in Picture Toggle
  const togglePiP = () => {
    if (!videoRef.current) return;
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(console.error);
    } else if (document.pictureInPictureEnabled) {
      videoRef.current.requestPictureInPicture().catch(console.error);
    }
  };

  // Timeline Scrubbing
  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, clickX / rect.width));
    if (videoRef.current && duration > 0) {
      videoRef.current.currentTime = percent * duration;
    }
  };

  const handleTimelineHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hoverX = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, hoverX / rect.width));
    setHoverPosition(hoverX);
    setHoverTime(percent * duration);
    setIsHoveringTimeline(true);
  };

  // Speed Change
  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSettingsMenu(false);
    addToast({
      title: 'Playback Speed',
      description: `Set to ${speed}x`,
      type: 'info'
    });
  };

  // Time formatting helper
  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Sync progress to watchlist store
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setCurrentTime(cur);
    setDuration(dur);

    // Save to history progress periodically
    const progress = Math.round((cur / dur) * 100);
    if (progress > 2 && Math.floor(cur) % 5 === 0) {
      updateWatchProgress(media.id, Math.floor(cur), Math.floor(dur), currentEpisode?.id);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'arrowleft':
        case 'j':
          e.preventDefault();
          handleSkip(-10);
          break;
        case 'arrowright':
        case 'l':
          e.preventDefault();
          handleSkip(10);
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'escape':
          if (showSettingsMenu || showAudioSubMenu || showEpisodeDrawer) {
            setShowSettingsMenu(false);
            setShowAudioSubMenu(false);
            setShowEpisodeDrawer(false);
          } else {
            navigate(-1);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isMuted, volume, duration, showSettingsMenu, showAudioSubMenu, showEpisodeDrawer]);

  const streamSource = currentEpisode?.videoUrl || media.videoUrl;
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={playerContainerRef}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center select-none overflow-hidden font-sans"
    >
      {/* 1. HTML5 OPEN VIDEO PLAYER ENGINE */}
      <video
        ref={videoRef}
        src={streamSource}
        autoPlay
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => {
          if (videoRef.current) {
            setDuration(videoRef.current.duration);
            setIsPlaying(!videoRef.current.paused);
          }
        }}
        onClick={togglePlay}
        className="w-full h-full object-contain cursor-pointer"
      />

      {/* Subtitles Overlay Banner */}
      {selectedSubtitle !== 'off' && isPlaying && (
        <div className="absolute bottom-28 inset-x-0 text-center pointer-events-none z-20 px-8">
          <span className="inline-block bg-black/80 text-white text-sm sm:text-base md:text-lg font-medium px-4 py-1.5 rounded-lg border border-purple-500/20 shadow-xl backdrop-blur-xs">
            [AI Synth Voice]: "Accessing neural quantum subroutines. Proceeding with sector bypass."
          </span>
        </div>
      )}

      {/* 2. TOP OVERLAY CONTROLS (TITLE & BACK BUTTON) */}
      <div
        className={`absolute top-0 inset-x-0 p-4 sm:p-8 bg-gradient-to-b from-black/90 via-black/50 to-transparent z-30 transition-opacity duration-300 flex items-center justify-between gap-4 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-2xl bg-slate-900/80 hover:bg-purple-900/80 border border-purple-500/30 text-white hover:text-cyan-400 hover:scale-105 transition-all cursor-pointer shadow-lg shrink-0"
            title="Exit Player"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="cyan" size="xs">
                {media.contentRating}
              </Badge>
              <Badge variant="purple" size="xs">
                Dolby Atmos 5.1
              </Badge>
              <Badge variant="green" size="xs">
                {selectedQuality === 'auto' ? '4K UHD' : selectedQuality}
              </Badge>
            </div>

            <h2 className="text-base sm:text-xl font-extrabold text-white truncate drop-shadow-md">
              {media.title}
              {currentEpisode && (
                <span className="text-slate-300 font-normal text-sm sm:text-base ml-2">
                  — S{currentEpisode.seasonNumber}:E{currentEpisode.episodeNumber} ({currentEpisode.title})
                </span>
              )}
            </h2>
          </div>
        </div>

        {/* Top Right Quick Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {media.type === 'series' && (
            <button
              onClick={() => setShowEpisodeDrawer(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-purple-500/30 hover:border-cyan-400 text-xs font-semibold text-white transition-all cursor-pointer shadow-md"
            >
              <Layers className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Episodes</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. BOTTOM CINEMA TRANSPORT BAR */}
      <div
        className={`absolute bottom-0 inset-x-0 p-4 sm:p-8 bg-gradient-to-t from-black/95 via-black/70 to-transparent z-30 transition-opacity duration-300 space-y-3 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Timeline Scrubbing Track */}
        <div
          className="relative w-full py-2 cursor-pointer group/timeline"
          onClick={handleTimelineClick}
          onMouseMove={handleTimelineHover}
          onMouseLeave={() => setIsHoveringTimeline(false)}
        >
          {/* Base Background Track */}
          <div className="w-full h-1.5 group-hover/timeline:h-2.5 bg-slate-800/80 rounded-full overflow-hidden transition-all">
            {/* Progress Fill Bar */}
            <div
              className="h-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-cyan-400 rounded-full relative shadow-[0_0_12px_#00f0ff]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Hover Time Tooltip */}
          {isHoveringTimeline && (
            <div
              className="absolute -top-7 px-2 py-0.5 rounded-md bg-slate-900 border border-purple-500/40 text-[11px] font-mono text-cyan-300 shadow-xl pointer-events-none transform -translate-x-1/2"
              style={{ left: `${hoverPosition}px` }}
            >
              {formatTime(hoverTime)}
            </div>
          )}
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between gap-4">
          {/* Left Cluster: Play, Skip, Volume, Duration */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Play / Pause */}
            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-white text-slate-950 hover:bg-cyan-400 hover:scale-105 transition-all cursor-pointer shadow-lg"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>

            {/* Skip Backward 10s */}
            <button
              onClick={() => handleSkip(-10)}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer p-1"
              title="Rewind 10s (Left Arrow)"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            {/* Skip Forward 10s */}
            <button
              onClick={() => handleSkip(10)}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer p-1"
              title="Forward 10s (Right Arrow)"
            >
              <RotateCw className="w-5 h-5" />
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-2 group/volume">
              <button
                onClick={toggleMute}
                className="text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer p-1"
                title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
              >
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="hidden sm:block w-16 sm:w-20 h-1.5 accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer transition-all"
                title="Volume"
              />
            </div>

            {/* Time Stamp Counter */}
            <div className="text-[11px] sm:text-xs font-mono text-slate-300 font-semibold tracking-wider shrink-0">
              <span>{formatTime(currentTime)}</span>
              <span className="text-slate-500 mx-1">/</span>
              <span className="text-slate-400">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right Cluster: Audio/Subs, Quality/Speed, PiP, Fullscreen */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Audio & Subtitles Menu Trigger */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowAudioSubMenu(!showAudioSubMenu);
                  setShowSettingsMenu(false);
                }}
                className={`p-2 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer ${
                  showAudioSubMenu ? 'bg-purple-600 text-white' : 'hover:bg-slate-900/80'
                }`}
                title="Audio & Subtitles"
              >
                <Subtitles className="w-5 h-5" />
              </button>

              {/* Audio & Subtitles Popover */}
              {showAudioSubMenu && (
                <div className="absolute bottom-12 right-0 w-72 sm:w-80 max-w-[calc(100vw-2rem)] p-4 rounded-2xl bg-[#0e1224]/95 backdrop-blur-xl border border-purple-500/30 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150 z-40">
                  {/* Audio Tracks */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Audio Tracks</h4>
                    <div className="space-y-1">
                      {AUDIO_TRACKS.map((track) => (
                        <button
                          key={track.id}
                          onClick={() => {
                            setSelectedAudio(track.id);
                            setShowAudioSubMenu(false);
                            addToast({ title: 'Audio Changed', description: track.label, type: 'info' });
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors cursor-pointer ${
                            selectedAudio === track.id
                              ? 'bg-purple-600 text-white font-bold'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate">{track.label}</span>
                          {selectedAudio === track.id && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subtitle Tracks */}
                  <div className="space-y-2 border-t border-slate-800 pt-3">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Subtitles</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {SUBTITLE_TRACKS.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => {
                            setSelectedSubtitle(sub.id);
                            setShowAudioSubMenu(false);
                            addToast({ title: 'Subtitle Changed', description: sub.label, type: 'info' });
                          }}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                            selectedSubtitle === sub.id
                              ? 'bg-purple-600 text-white font-bold'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span>{sub.label}</span>
                          {selectedSubtitle === sub.id && <Check className="w-3 h-3" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quality & Speed Settings */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowSettingsMenu(!showSettingsMenu);
                  setShowAudioSubMenu(false);
                }}
                className={`p-2 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer ${
                  showSettingsMenu ? 'bg-purple-600 text-white' : 'hover:bg-slate-900/80'
                }`}
                title="Playback Settings"
              >
                <Settings className="w-5 h-5" />
              </button>

              {/* Settings Popover */}
              {showSettingsMenu && (
                <div className="absolute bottom-12 right-0 w-64 max-w-[calc(100vw-2rem)] p-4 rounded-2xl bg-[#0e1224]/95 backdrop-blur-xl border border-purple-500/30 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150 z-40">
                  {/* Quality */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Video Quality</h4>
                    <div className="space-y-1">
                      {QUALITY_OPTIONS.map((q) => (
                        <button
                          key={q.id}
                          onClick={() => {
                            setSelectedQuality(q.id);
                            setShowSettingsMenu(false);
                            addToast({ title: 'Quality Set', description: q.label, type: 'info' });
                          }}
                          className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                            selectedQuality === q.id
                              ? 'bg-purple-600 text-white font-bold'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate">{q.label}</span>
                          {selectedQuality === q.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Speed */}
                  <div className="space-y-2 border-t border-slate-800 pt-3">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Playback Speed</h4>
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                      {SPEED_OPTIONS.map((speed) => (
                        <button
                          key={speed}
                          onClick={() => handleSpeedChange(speed)}
                          className={`px-2 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                            playbackSpeed === speed
                              ? 'bg-purple-600 text-white font-bold'
                              : 'text-slate-400 hover:bg-slate-800'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Picture in Picture */}
            <button
              onClick={togglePiP}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/80 transition-all cursor-pointer hidden sm:inline-flex"
              title="Picture in Picture"
            >
              <PictureInPicture className="w-5 h-5" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-900/80 transition-all cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen (F)' : 'Fullscreen (F)'}
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. EPISODE DRAWER (FOR SERIES) */}
      {showEpisodeDrawer && (
        <div className="fixed inset-y-0 right-0 w-80 sm:w-96 bg-[#090b16]/95 backdrop-blur-2xl border-l border-purple-500/30 p-6 z-50 flex flex-col space-y-4 shadow-2xl animate-in slide-in-from-right duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" /> Episode Selector
            </h3>
            <button
              onClick={() => setShowEpisodeDrawer(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {allEpisodes.map((ep) => (
              <div
                key={ep.id}
                onClick={() => {
                  navigate(`/watch/${media.id}?ep=${ep.id}`);
                  setShowEpisodeDrawer(false);
                }}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex gap-3 items-center ${
                  currentEpisode?.id === ep.id
                    ? 'bg-purple-950/80 border-cyan-400 shadow-md'
                    : 'bg-[#0e1224] border-purple-500/20 hover:border-purple-500/50'
                }`}
              >
                <div className="relative w-20 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0">
                  <img src={ep.thumbnailUrl || media.backdropUrl} alt={ep.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-1 right-1 px-1 rounded bg-black/80 text-[9px] font-mono text-white font-bold">
                    {ep.duration}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h5 className="text-xs font-bold text-white truncate">
                    {ep.episodeNumber}. {ep.title}
                  </h5>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{ep.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

