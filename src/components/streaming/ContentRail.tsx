import React, { useRef } from 'react';
import { MediaItem } from '../../types';
import { ContentCard } from './ContentCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ContentRailProps {
  title: string;
  items: MediaItem[];
  aspect?: 'portrait' | 'landscape';
  subtitle?: string;
}

export const ContentRail: React.FC<ContentRailProps> = ({
  title,
  items,
  aspect = 'portrait',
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
    <div className="relative group/rail space-y-3 py-4 max-w-[1800px] mx-auto">
      {/* Header — Perfectly Aligned */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 flex items-baseline justify-between">
        <div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white tracking-wide">
            {title}
          </h2>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>

      {/* Carousel Track with Navigation Buttons */}
      <div className="relative">
        {/* Left Arrow Button */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-0 inset-y-0 w-12 sm:w-16 bg-gradient-to-r from-black/95 to-transparent z-30 flex items-center justify-center text-white opacity-0 group-hover/rail:opacity-100 hover:text-cyan-400 hover:scale-110 transition-all cursor-pointer disabled:hidden"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md" />
        </button>

        {/* Scrollable Track — Starts on Exact Same Left Margin */}
        <div
          ref={railRef}
          className="flex items-center gap-4 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 md:px-12 lg:px-16 py-2"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className={`shrink-0 ${
                aspect === 'portrait' ? 'w-40 sm:w-48 md:w-56 lg:w-60' : 'w-64 sm:w-72 md:w-80 lg:w-88'
              }`}
            >
              <ContentCard media={item} aspect={aspect} />
            </div>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-0 inset-y-0 w-12 sm:w-16 bg-gradient-to-l from-black/95 to-transparent z-30 flex items-center justify-center text-white opacity-0 group-hover/rail:opacity-100 hover:text-cyan-400 hover:scale-110 transition-all cursor-pointer disabled:hidden"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md" />
        </button>
      </div>
    </div>
  );
};
