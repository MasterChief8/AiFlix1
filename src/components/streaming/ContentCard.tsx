import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { MediaItem } from '../../types';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Play, Plus, Check } from 'lucide-react';

interface ContentCardProps {
  media: MediaItem;
  className?: string;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  media,
  className = ''
}) => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const { isInMyList, toggleMyList } = useWatchlistStore();
  const { addToast } = useToastStore();

  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [popupCoords, setPopupCoords] = useState<{ top: number; left: number; width: number } | null>(null);

  const inList = isInMyList(media.id);

  // Intentional hover wait time (700ms) on pointer devices; touch devices tap to navigate directly
  const handleMouseEnter = () => {
    // Only trigger hover expansion on devices with fine pointer and hover support (desktop/laptop)
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (isMounted) {
      setIsVisible(true);
      return;
    }

    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
    }

    openTimerRef.current = window.setTimeout(() => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        // Mini details: width increased by additional 10% (clamped to max 315px)
        const maxScreenAllowed = Math.max(window.innerWidth - 24, 220);
        const expandedWidth = Math.min(
          Math.max(Math.round(rect.width * 1.33), 220),
          Math.min(maxScreenAllowed, 315)
        );
        const widthDiff = expandedWidth - rect.width;
        let left = rect.left - widthDiff / 2;
        let top = rect.top - 12;

        // Viewport safety clamping
        if (left < 12) left = 12;
        if (left + expandedWidth > window.innerWidth - 12) {
          left = window.innerWidth - expandedWidth - 12;
        }

        // Vertical space calculation: increased height by 20% (clamped to max 410px)
        const estimatedHeight = Math.min(Math.round(expandedWidth * 1.26), 410);
        if (top + estimatedHeight > window.innerHeight - 12) {
          top = Math.max(76, window.innerHeight - estimatedHeight - 12);
        }
        if (top < 70) top = 70; // Keep below fixed navbar

        setPopupCoords({ top, left, width: expandedWidth });
        setIsMounted(true);
        // Double rAF ensures DOM paint before triggering the smooth CSS transition
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsVisible(true);
          });
        });
      }
    }, 700);
  };

  const handleMouseLeave = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }

    // Grace period before starting smooth exit
    closeTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
      // Unmount after smooth transition concludes (400ms)
      closeTimerRef.current = window.setTimeout(() => {
        setIsMounted(false);
      }, 400);
    }, 200);
  };

  const handlePortalMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsVisible(true);
  };

  const handlePortalMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
      closeTimerRef.current = window.setTimeout(() => {
        setIsMounted(false);
      }, 400);
    }, 200);
  };

  // Close popup smoothly when user scrolls the page
  useEffect(() => {
    const handleScroll = () => {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      if (isMounted) {
        setIsVisible(false);
        setIsMounted(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMounted]);

  // Clean up all timers on unmount
  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleToggleList = (e: React.MouseEvent) => {
    e.stopPropagation();
    const added = toggleMyList(media.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${media.title}" has been updated in your list.`,
      type: 'info'
    });
  };

  const handleNavigateDetails = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setIsVisible(false);
    setIsMounted(false);
    navigate(media.type === 'movie' ? `/movie/${media.id}` : `/series/${media.id}`);
  };

  const posterImage = media.landscapePosterUrl || media.backdropUrl;

  return (
    <>
      {/* 1. Base Idle Card: Fluid 16:9 Landscape Artwork with Title & Category Only */}
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => handleNavigateDetails()}
        className={`group relative w-full select-none cursor-pointer transition-all duration-300 ${className}`}
      >
        <div className="relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#12141e] border border-white/10 shadow-lg shadow-black/60 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:shadow-2xl">
          <img
            src={posterImage}
            alt={media.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Clean Vignette & Responsive Title/Category Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-2 sm:p-2.5">
            <h4 className="text-[11px] sm:text-xs lg:text-[13px] font-black text-white truncate drop-shadow-md tracking-tight">
              {media.title}
            </h4>
            <span className="text-[9px] sm:text-[10px] text-cyan-300 font-bold tracking-wide mt-0.5">
              {media.genre[0]}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Mini-Details Hover Expander: Decreased horizontally by 40% and vertically by 20% */}
      {isMounted && popupCoords && createPortal(
        <div
          onMouseEnter={handlePortalMouseEnter}
          onMouseLeave={handlePortalMouseLeave}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'fixed',
            top: `${popupCoords.top}px`,
            left: `${popupCoords.left}px`,
            width: `${popupCoords.width}px`,
            zIndex: 100,
          }}
          className={`rounded-xl sm:rounded-2xl overflow-hidden bg-[#12141e] border border-white/25 shadow-[0_20px_50px_rgba(0,0,0,0.95)] pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${
            isVisible
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-[0.96] translate-y-1'
          }`}
        >
          {/* Expanded Landscape Artwork Preview with Title */}
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <img
              src={posterImage}
              alt={media.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12141e] via-[#12141e]/35 to-transparent" />
            
            <div className="absolute bottom-2 left-3 right-3">
              <h3 className="text-xs sm:text-sm font-black text-white drop-shadow-lg tracking-tight truncate">
                {media.title}
              </h3>
            </div>
          </div>

          {/* Content Details: Bold Typography */}
          <div className="p-3 sm:p-3.5 space-y-2.5 bg-[#12141e]">
            {/* Action Buttons: Play & Watchlist Toggle */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Play Button */}
              <button
                onClick={handleNavigateDetails}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-black text-xs transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span className="font-black">Play</span>
              </button>

              {/* Add to Watchlist Button */}
              <button
                onClick={handleToggleList}
                className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer ${
                  inList 
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300' 
                    : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                }`}
                title={inList ? 'In Watchlist' : 'Add to Watchlist'}
              >
                {inList ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Metadata Line (Bold) */}
            <div className="flex items-center flex-wrap gap-1.5 text-[10px] sm:text-[11px] text-white font-extrabold">
              {media.matchPercentage && (
                <span className="text-emerald-400 font-black">
                  {media.matchPercentage}%
                </span>
              )}
              <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9px] sm:text-[10px] font-black text-white border border-white/25">
                {media.contentRating}
              </span>
              <span className="font-extrabold text-slate-100">{media.duration || `${media.seasons?.length || 1}S`}</span>
              <span className="text-slate-400 font-bold">•</span>
              <span className="text-cyan-300 font-mono text-[9px] sm:text-[10px] font-black">
                {media.videoFormats?.[0] || '4K'}
              </span>
            </div>

            {/* Plot Synopsis (Bold) */}
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-100 line-clamp-3 leading-relaxed tracking-tight">
              {media.description}
            </p>

            {/* Category / Genre tags (Bold) */}
            <div className="text-[10px] sm:text-[11px] font-extrabold text-slate-300 pt-0.5 flex items-center gap-1.5 flex-wrap">
              {media.genre.slice(0, 3).map((g, idx) => (
                <span key={g} className="flex items-center gap-1.5">
                  <span className="text-white font-extrabold hover:text-cyan-300 transition-colors">{g}</span>
                  {idx < Math.min(media.genre.length - 1, 2) && (
                    <span className="text-cyan-400/80 font-black">•</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
