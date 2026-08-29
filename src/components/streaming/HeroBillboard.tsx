import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MediaItem } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { useWatchlistStore } from '../../store/watchlistStore';
import { useToastStore } from '../../store/toastStore';
import { Play, Plus, Check, Info, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface HeroBillboardProps {
  media: MediaItem;
}

export const HeroBillboard: React.FC<HeroBillboardProps> = ({ media }) => {
  const navigate = useNavigate();
  const { isInMyList, toggleMyList } = useWatchlistStore();
  const { addToast } = useToastStore();
  const [isMuted, setIsMuted] = useState(true);

  const inList = isInMyList(media.id);

  const handleToggleList = () => {
    const added = toggleMyList(media.id);
    addToast({
      title: added ? 'Added to Watchlist' : 'Removed from Watchlist',
      description: `"${media.title}" has been updated in your list.`,
      type: 'info'
    });
  };

  return (
    <div className="relative w-full min-h-[560px] sm:min-h-[640px] md:h-[88vh] max-h-[900px] overflow-hidden flex flex-col justify-end">
      {/* Background Image & Vignettes */}
      <div className="absolute inset-0">
        <img
          src={media.backdropUrl}
          alt={media.title}
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Cinema Vignette Multi-Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080e] via-[#07080e]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080e]/95 via-[#07080e]/50 to-transparent" />
      </div>

      {/* Hero Content Container — Perfectly Aligned with Rails Below */}
      <div className="relative max-w-[1800px] mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16 pt-28 sm:pt-36 pb-20 sm:pb-24 z-10">
        <div className="max-w-2xl lg:max-w-3xl space-y-3 sm:space-y-4">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {media.isAiOriginal && (
              <Badge variant="cyan" size="xs">
                <Sparkles className="w-2.5 h-2.5 mr-1" /> AI Original
              </Badge>
            )}
            <Badge variant="purple" size="xs">
              {media.aspectRatio}
            </Badge>
            <Badge variant="green" size="xs">
              {media.matchPercentage}% Match
            </Badge>
            <Badge variant="solid-dark" size="xs">
              {media.ageRating}
            </Badge>
            {media.duration && (
              <span className="text-[11px] sm:text-xs font-mono text-slate-300 font-semibold">{media.duration}</span>
            )}
          </div>

          {/* Clean Cinematic Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] leading-tight font-display">
            {media.title}
          </h1>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm md:text-base text-slate-200 line-clamp-3 leading-relaxed drop-shadow-md font-normal max-w-xl lg:max-w-2xl">
            {media.description}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <Button
              size="md"
              variant="cyan"
              onClick={() => navigate(`/watch/${media.id}`)}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="font-bold shadow-lg shadow-cyan-950/80"
            >
              Play Now
            </Button>

            <Button
              size="md"
              variant="outline"
              onClick={handleToggleList}
              leftIcon={inList ? <Check className="w-4 h-4 text-cyan-400" /> : <Plus className="w-4 h-4" />}
            >
              {inList ? 'In My List' : 'Add to List'}
            </Button>

            <Button
              size="md"
              variant="secondary"
              onClick={() => navigate(media.type === 'movie' ? `/movie/${media.id}` : `/series/${media.id}`)}
              leftIcon={<Info className="w-4 h-4 text-purple-400" />}
              className="hidden sm:inline-flex"
            >
              Details
            </Button>
          </div>
        </div>

        {/* Mute Toggle Button */}
        <div className="absolute right-4 sm:right-8 md:right-12 lg:right-16 bottom-20 sm:bottom-24 flex items-center gap-3">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2.5 sm:p-3 rounded-full bg-slate-900/80 backdrop-blur-md border border-purple-500/30 text-white hover:border-cyan-400 hover:scale-105 transition-all cursor-pointer shadow-lg"
            aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />}
          </button>
        </div>
      </div>
    </div>
  );
};
