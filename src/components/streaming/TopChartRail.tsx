import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MediaItem } from '../../types';
import { Badge } from '../common/Badge';
import { Award, ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface TopChartRailProps {
  title?: string;
  subtitle?: string;
  items: MediaItem[];
}

export const TopChartRail: React.FC<TopChartRailProps> = ({
  title = 'Top 10 AI Movies & Series Today',
  subtitle = 'Most streamed generative productions worldwide right now',
  items
}) => {
  const navigate = useNavigate();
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
    <div className="relative group/topchart space-y-3 py-4 max-w-[1800px] mx-auto">
      {/* Header — Perfectly Aligned */}
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 flex items-baseline justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-0.5">
            <Award className="w-3.5 h-3.5" /> Global Top Chart
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white tracking-tight">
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
          className="absolute left-0 inset-y-0 w-12 sm:w-16 bg-gradient-to-r from-black/95 to-transparent z-30 flex items-center justify-center text-white opacity-0 group-hover/topchart:opacity-100 hover:text-cyan-400 hover:scale-110 transition-all cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-lg" />
        </button>

        {/* Scrollable Track — Aligned to Exact Same Padding */}
        <div
          ref={railRef}
          className="flex items-center gap-3 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 md:px-12 lg:px-16 py-3"
        >
          {topItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => navigate(item.type === 'movie' ? `/movie/${item.id}` : `/series/${item.id}`)}
              className="group relative flex items-center shrink-0 cursor-pointer select-none"
            >
              {/* Giant Rank Number */}
              <div className="w-10 sm:w-16 md:w-20 lg:w-24 shrink-0 flex items-center justify-center -mr-3 sm:-mr-4 md:-mr-6 z-0">
                <span className="rank-number text-7xl sm:text-8xl md:text-9xl font-black select-none group-hover:scale-105 transition-transform duration-300">
                  {idx + 1}
                </span>
              </div>

              {/* Poster Card */}
              <div className="relative w-32 sm:w-44 md:w-52 lg:w-56 aspect-[2/3] rounded-2xl overflow-hidden bg-slate-900 border border-purple-500/30 group-hover:border-cyan-400 group-hover:shadow-2xl group-hover:shadow-cyan-950/70 transition-all duration-300 z-10">
                <img
                  src={item.posterUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                {/* Match Percentage Badge */}
                <div className="absolute top-2.5 right-2.5 z-20">
                  <Badge variant="green" size="xs">
                    {item.matchPercentage}%
                  </Badge>
                </div>

                {/* Hover Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <div className="p-3 rounded-full bg-cyan-400 text-slate-950 shadow-xl shadow-cyan-950 hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                </div>

                {/* Bottom Title Info */}
                <div className="absolute inset-x-0 bottom-0 p-3 z-20">
                  <h3 className="text-white text-xs sm:text-sm font-bold truncate group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[10px] text-slate-300 font-mono flex items-center gap-1.5 mt-0.5">
                    <span>{item.releaseYear}</span>
                    <span>•</span>
                    <span className="text-purple-300">{item.genre[0]}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-0 inset-y-0 w-12 sm:w-16 bg-gradient-to-l from-black/95 to-transparent z-30 flex items-center justify-center text-white opacity-0 group-hover/topchart:opacity-100 hover:text-cyan-400 hover:scale-110 transition-all cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10 drop-shadow-lg" />
        </button>
      </div>
    </div>
  );
};
