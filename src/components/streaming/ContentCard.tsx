import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MediaItem } from '../../types';
import { Badge } from '../common/Badge';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Play, Plus, Check, Info, Sparkles } from 'lucide-react';

interface ContentCardProps {
  media: MediaItem;
  aspect?: 'portrait' | 'landscape';
  className?: string;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  media,
  aspect = 'portrait',
  className = ''
}) => {
  const navigate = useNavigate();
  const { isInMyList, toggleMyList } = useWatchlistStore();
  const { addToast } = useToastStore();
  const [isHovered, setIsHovered] = useState(false);

  const inList = isInMyList(media.id);

  const handleToggleList = (e: React.MouseEvent) => {
    e.stopPropagation();
    const added = toggleMyList(media.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${media.title}" updated.`,
      type: 'info'
    });
  };

  const handleClickCard = () => {
    navigate(media.type === 'movie' ? `/movie/${media.id}` : `/series/${media.id}`);
  };

  const isPortrait = aspect === 'portrait';

  return (
    <div
      onClick={handleClickCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 bg-[#0d101d] border border-purple-500/20 hover:border-cyan-400/60 hover:shadow-2xl hover:shadow-purple-950/80 hover:-translate-y-1.5 ${
        isPortrait ? 'aspect-[2/3]' : 'aspect-video'
      } ${className}`}
    >
      <img
        src={isPortrait ? media.posterUrl : media.backdropUrl}
        alt={media.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
        {media.isAiOriginal ? (
          <Badge variant="cyan" size="xs">
            <Sparkles className="w-2.5 h-2.5 mr-1" /> AI
          </Badge>
        ) : <span />}

        <Badge variant="green" size="xs">
          {media.matchPercentage}% Match
        </Badge>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-3.5 flex flex-col justify-end space-y-2 z-10">
        <h3 className="font-bold text-white text-xs sm:text-sm truncate drop-shadow-md group-hover:text-cyan-300 transition-colors">
          {media.title}
        </h3>

        <div className="flex items-center gap-2 text-[10px] text-slate-300 font-mono">
          <span>{media.releaseYear}</span>
          <span>•</span>
          <span>{media.ageRating}</span>
          <span>•</span>
          <span className="text-purple-300">{media.genre[0]}</span>
        </div>

        <div className="flex items-center justify-between pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/watch/${media.id}`);
              }}
              className="p-2 rounded-full bg-cyan-400 text-slate-950 hover:bg-white hover:scale-110 transition-all shadow-md cursor-pointer"
              title="Play Now"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>

            <button
              onClick={handleToggleList}
              className="p-2 rounded-full bg-slate-900/90 border border-purple-500/40 text-white hover:border-cyan-400 hover:text-cyan-300 transition-all cursor-pointer"
              title={inList ? 'Remove from My List' : 'Add to My List'}
            >
              {inList ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Plus className="w-3.5 h-3.5" />}
            </button>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClickCard();
            }}
            className="p-2 rounded-full bg-slate-900/90 border border-purple-500/40 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="More Information"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

