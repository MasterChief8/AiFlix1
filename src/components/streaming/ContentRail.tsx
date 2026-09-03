import React, { useRef } from 'react';
import { MediaItem } from '../../types';
import { ContentCard } from './ContentCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ContentRailProps {
  title: string;
  items: MediaItem[];
  subtitle?: string;
}

export const ContentRail: React.FC<ContentRailProps> = ({
  title,
  items,
  subtitle
}) => {
  const railRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (railRef.current) {
      const scrollAmount = direction === 'left' ? -railRef.current.clientWidth * 0.75 : railRef.current.clientWidth * 0.75;
      railRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="relative group/rail space-y-1.5 py-2 sm:py-2.5 max-w-[1800px] mx-auto hover:z-30 transition-all">
      {/* Category Section Header */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 flex items-baseline justify-between">
        <div>
          <h2 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>

      {/* Carousel Track with Navigation Controls */}
      <div className="relative">
        {/* Left Arrow Button (desktop/tablet hover only, hidden on mobile) */}
        <button
          onClick={() => handleScroll('left')}
          className="hidden sm:flex absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#06070a]/90 backdrop-blur-md border border-white/15 z-30 items-center justify-center text-white opacity-0 group-hover/rail:opacity-100 hover:!opacity-100 hover:bg-white hover:text-slate-950 hover:scale-110 transition-all cursor-pointer shadow-2xl shadow-black"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Scrollable Landscape Track */}
        <div
          ref={railRef}
          className="flex items-center gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 md:px-12 lg:px-16 py-2 sm:py-2.5"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="shrink-0 w-[8rem] sm:w-[9.3rem] md:w-[10.6rem] lg:w-[12rem] xl:w-[13.3rem] 2xl:w-[14rem] max-w-[85vw]"
            >
              <ContentCard media={item} />
            </div>
          ))}
        </div>

        {/* Right Arrow Button (desktop/tablet hover only, hidden on mobile) */}
        <button
          onClick={() => handleScroll('right')}
          className="hidden sm:flex absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#06070a]/90 backdrop-blur-md border border-white/15 z-30 items-center justify-center text-white opacity-0 group-hover/rail:opacity-100 hover:!opacity-100 hover:bg-white hover:text-slate-950 hover:scale-110 transition-all cursor-pointer shadow-2xl shadow-black"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
