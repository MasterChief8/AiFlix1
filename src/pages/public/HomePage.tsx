import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { HeroBillboard } from '../../components/streaming/HeroBillboard';
import { ContentRail } from '../../components/streaming/ContentRail';
import { TopChartRail } from '../../components/streaming/TopChartRail';
import { useWatchlistStore } from '../../store/watchlistStore';
import { Button } from '../../components/common/Button';
import { Film } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { watchHistory } = useWatchlistStore();

  const heroMedia = MOCK_MEDIA_ITEMS[0]; // Severance Colony

  const trendingItems = MOCK_MEDIA_ITEMS.filter((m) => m.isTrending);
  const comedyItems = MOCK_MEDIA_ITEMS.filter((m) => m.genre.includes('Comedy'));
  const tvSeriesItems = MOCK_MEDIA_ITEMS.filter((m) => m.type === 'series');
  const actionItems = MOCK_MEDIA_ITEMS.filter((m) => m.genre.includes('Action & Adventure'));
  const romanceItems = MOCK_MEDIA_ITEMS.filter((m) => m.genre.includes('Romance'));
  const topMovies = MOCK_MEDIA_ITEMS.filter((m) => m.type === 'movie');

  const continueWatchingItems = watchHistory
    .map((h) => MOCK_MEDIA_ITEMS.find((m) => m.id === h.mediaId))
    .filter(Boolean) as typeof MOCK_MEDIA_ITEMS;

  return (
    <div className="min-h-screen bg-[#06070a] pb-24 overflow-x-hidden">
      {/* Hero Billboard Carousel */}
      <HeroBillboard items={trendingItems.slice(0, 5)} />

      {/* Content Rails Container */}
      <div className="relative -mt-10 sm:-mt-16 z-20 space-y-2.5 sm:space-y-3.5">
        {/* Continue Watching */}
        {continueWatchingItems.length > 0 && (
          <ContentRail
            title="Continue Watching"
            items={continueWatchingItems}
          />
        )}

        {/* Trending Now */}
        <ContentRail
          title="Trending Now"
          items={trendingItems}
        />

        {/* Top 10 Movies & Series Today */}
        <TopChartRail
          title="Top 10 Today"
          items={MOCK_MEDIA_ITEMS}
        />

        {/* Comedy Movies (Matches Screenshot) */}
        <ContentRail
          title="Comedy Movies"
          items={comedyItems}
        />

        {/* Latest TV (Matches Screenshot) */}
        <ContentRail
          title="Latest TV"
          items={tvSeriesItems}
        />

        {/* Action & Thrillers */}
        <ContentRail
          title="Action & Thrillers"
          items={actionItems}
        />

        {/* New Age Romance (Matches Screenshot) */}
        <ContentRail
          title="New Age Romance"
          items={romanceItems}
        />

        {/* Top Movies (Matches Screenshot) */}
        <ContentRail
          title="Top Movies"
          items={topMovies}
        />

        {/* Streaming Banner CTA */}
        <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-8 sm:py-12">
          <div className="relative p-6 sm:p-10 md:p-12 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl shadow-black/90 overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/15 text-[11px] font-semibold tracking-wide backdrop-blur-md">
                <Film className="w-3.5 h-3.5 text-cyan-400" /> Unlimited Entertainment
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                Watch Anywhere. Cancel Anytime.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Stream blockbusters, original series, and documentaries in 4K Ultra HD and Dolby Atmos across all your favorite devices.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto z-10 shrink-0">
              <Button
                size="md"
                variant="primary"
                onClick={() => navigate('/pricing')}
                className="font-bold shadow-lg"
              >
                Explore Plans
              </Button>
              <Button
                size="md"
                variant="secondary"
                onClick={() => navigate('/movies')}
              >
                Browse All Movies
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
