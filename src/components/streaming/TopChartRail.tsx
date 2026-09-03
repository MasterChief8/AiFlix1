import React, { useRef } from 'react';
import { MediaItem } from '../../types';
import { ContentCard } from './ContentCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TopChartRailProps {
  title?: string;
  subtitle?: string;
  items: MediaItem[];
}

export const TopChartRail: React.FC<TopChartRailProps> = ({
  title = 'Top 10 Today',
  subtitle,
  items
}) => {
  const railRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (railRef.current) {
      const scrollAmount = direction === 'left' ? -railRef.current.clientWidth * 0.75 : railRef.current.clientWidth * 0.75;
      railRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const topItems = items.slice(0, 10);

  if (topItems.length === 0) return null;

  return (
    <div className="relative group/topchart space-y-1.5 py-2 sm:py-2.5 max-w-[1800px] mx-auto hover:z-30 transition-all">
      {/* Clean Category Section Header: "Top 10 Today" */}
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
          className="hidden sm:flex absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#06070a]/90 backdrop-blur-md border border-white/15 z-30 items-center justify-center text-white opacity-0 group-hover/topchart:opacity-100 hover:!opacity-100 hover:bg-white hover:text-slate-950 hover:scale-110 transition-all cursor-pointer shadow-2xl shadow-black"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Scrollable Landscape Track with Generous Spacing for High Rank Visibility */}
        <div
          ref={railRef}
          className="flex items-center gap-5 sm:gap-7 md:gap-9 lg:gap-11 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 md:px-12 lg:px-16 py-2 sm:py-2.5"
        >
          {topItems.map((item, idx) => {
            const isDoubleDigit = idx >= 9;
            return (
              <div
                key={item.id}
                className="relative flex items-center shrink-0 group/item"
              >
                {/* Metallic Rank Number - Distinct width & position BEHIND the card */}
                <div
                  className={`relative z-0 select-none pointer-events-none ${
                    isDoubleDigit
                      ? 'w-11 sm:w-14 md:w-18 lg:w-21 -mr-2 sm:-mr-3 md:-mr-4.5 lg:-mr-5.5'
                      : 'w-7 sm:w-10 md:w-12 lg:w-15 -mr-1.5 sm:-mr-2 md:-mr-3 lg:-mr-4'
                  } shrink-0 flex items-center justify-start`}
                >
                  <span className="rank-number text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter">
                    {idx + 1}
                  </span>
                </div>

                {/* Landscape Card - Layered IN FRONT of the number (relative z-10) */}
                <div className="relative z-10 w-[8rem] sm:w-[9.3rem] md:w-[10.6rem] lg:w-[12rem] xl:w-[13.3rem] 2xl:w-[14rem] max-w-[85vw] shrink-0">
                  <ContentCard media={item} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Arrow Button (desktop/tablet hover only, hidden on mobile) */}
        <button
          onClick={() => handleScroll('right')}
          className="hidden sm:flex absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#06070a]/90 backdrop-blur-md border border-white/15 z-30 items-center justify-center text-white opacity-0 group-hover/topchart:opacity-100 hover:!opacity-100 hover:bg-white hover:text-slate-950 hover:scale-110 transition-all cursor-pointer shadow-2xl shadow-black"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
