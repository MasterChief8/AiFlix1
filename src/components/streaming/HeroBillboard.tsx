import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MediaItem } from '../../types';
import { Button } from '../common/Button';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Play, Plus, Check, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroBillboardProps {
  items?: MediaItem[];
  media?: MediaItem;
}

export const HeroBillboard: React.FC<HeroBillboardProps> = ({ items, media }) => {
  const navigate = useNavigate();
  const { isInMyList, toggleMyList } = useWatchlistStore();
  const { addToast } = useToastStore();

  const carouselItems = useMemo(() => {
    if (items && items.length > 0) return items;
    if (media) return [media];
    return [];
  }, [items, media]);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  // Synchronize audio muted property whenever isMuted changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Auto-sliding interval (pauses on hover, slightly longer for video trailers)
  useEffect(() => {
    if (carouselItems.length <= 1 || isPaused) return;

    const currentItem = carouselItems[currentIndex];
    const durationMs = currentItem?.trailerUrl ? 11000 : 7000;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    }, durationMs);

    return () => clearInterval(timer);
  }, [carouselItems, currentIndex, isPaused]);

  if (carouselItems.length === 0) return null;

  const currentMedia = carouselItems[currentIndex] || carouselItems[0];
  const inList = isInMyList(currentMedia.id);

  const handleToggleList = () => {
    const added = toggleMyList(currentMedia.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${currentMedia.title}" has been updated in your list.`,
      type: 'info'
    });
  };

  const handlePrevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleNextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[540px] sm:min-h-[620px] md:h-[88vh] max-h-[900px] overflow-hidden flex flex-col justify-end select-none group/hero"
    >
      {/* 1. Cinematic Background Crossfade Slides (Video Trailer or High-Res Artwork) */}
      {carouselItems.map((item, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Base Image Poster: Always present as instant backdrop and seamless fallback */}
            <img
              src={item.backdropUrl}
              alt={item.title}
              className={`w-full h-full object-cover object-center transform transition-transform duration-7000 ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />

            {/* Video Trailer Engine: Autoplays in background when active and trailerUrl exists */}
            {isActive && item.trailerUrl && (
              <video
                ref={videoRef}
                key={`hero-trailer-${item.id}`}
                src={item.trailerUrl}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="absolute inset-0 w-full h-full object-cover object-center animate-in fade-in duration-700"
              />
            )}

            {/* Multi-Directional Gradient Vignette (protects legibility over both image & video) */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-[#06070a]/60 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070a]/95 via-[#06070a]/45 to-transparent pointer-events-none" />
          </div>
        );
      })}

      {/* 2. Hero Content Container */}
      <div className="relative max-w-[1800px] mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 pt-32 sm:pt-40 pb-16 sm:pb-24 z-10">
        <div key={currentMedia.id} className="max-w-2xl lg:max-w-3xl space-y-3 sm:space-y-4 animate-in fade-in duration-500">
          {/* Metadata Strip */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-medium tracking-wide">
            {currentMedia.isOriginal && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/10 text-white backdrop-blur-md border border-white/15 text-[10px] font-bold tracking-wider">
                AIPHLIX ORIGINAL
              </span>
            )}
            {currentMedia.trailerUrl && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-cyan-400/15 text-cyan-300 backdrop-blur-md border border-cyan-400/25 text-[10px] font-bold tracking-wider">
                <Play className="w-2.5 h-2.5 fill-current" /> TRAILER
              </span>
            )}
            <span className="text-emerald-400 font-semibold">{currentMedia.matchPercentage}% Match</span>
            <span className="text-slate-500">•</span>
            <span>{currentMedia.releaseYear}</span>
            <span className="text-slate-500">•</span>
            <span className="px-1.5 py-0.5 rounded-sm bg-white/10 text-slate-200 text-[10px] font-mono border border-white/10">
              {currentMedia.contentRating}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-cyan-400 font-mono text-[10px]">{currentMedia.videoFormats?.[0] || '4K UHD'}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">{currentMedia.genre.slice(0, 2).join(', ')}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] leading-none font-display">
            {currentMedia.title}
          </h1>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm md:text-base text-slate-200 line-clamp-3 leading-relaxed drop-shadow-md font-normal max-w-xl lg:max-w-2xl">
            {currentMedia.description}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="md"
              variant="primary"
              onClick={() => navigate(`/watch/${currentMedia.id}`)}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="font-extrabold px-6 py-2.5 shadow-lg cursor-pointer"
            >
              Play Now
            </Button>

            <Button
              size="md"
              variant="secondary"
              onClick={handleToggleList}
              leftIcon={inList ? <Check className="w-4 h-4 text-cyan-400" /> : <Plus className="w-4 h-4" />}
              className="cursor-pointer"
            >
              {inList ? 'In Watchlist' : 'Add to List'}
            </Button>
          </div>
        </div>

        {/* Bottom Right Controls Strip: Slide Indicators & Audio Mute */}
        <div className="absolute right-4 sm:right-8 md:right-12 lg:right-16 bottom-16 sm:bottom-24 flex items-center gap-4 z-20">
          {/* Carousel Slide Indicators */}
          {carouselItems.length > 1 && (
            <div className="hidden sm:flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              {carouselItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-6 bg-cyan-400'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}

          {/* Audio Mute Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white hover:scale-105 transition-all cursor-pointer shadow-lg"
            aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />}
          </button>
        </div>

        {/* Carousel Arrow Navigation (Visible on Hero Hover) */}
        {carouselItems.length > 1 && (
          <>
            <button
              onClick={handlePrevSlide}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover/hero:opacity-100 transition-all cursor-pointer z-20"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextSlide}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover/hero:opacity-100 transition-all cursor-pointer z-20"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
