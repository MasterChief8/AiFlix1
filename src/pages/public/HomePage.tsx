import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { HeroBillboard } from '../../components/streaming/HeroBillboard';
import { ContentRail } from '../../components/streaming/ContentRail';
import { TopChartRail } from '../../components/streaming/TopChartRail';
import { useWatchlistStore } from '../../store/watchlistStore';
import { Button } from '../../components/common/Button';
import { Sparkles } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { watchHistory } = useWatchlistStore();

  const heroMedia = MOCK_MEDIA_ITEMS[0];

  const trendingItems = MOCK_MEDIA_ITEMS.filter((m) => m.isTrending);
  const aiOriginals = MOCK_MEDIA_ITEMS.filter((m) => m.isAiOriginal);
  const sciFiItems = MOCK_MEDIA_ITEMS.filter((m) => m.genre.includes('Sci-Fi & Space'));
  const animeItems = MOCK_MEDIA_ITEMS.filter((m) => m.genre.includes('Anime Style'));
  const thrillerItems = MOCK_MEDIA_ITEMS.filter((m) => m.genre.includes('Psychological Thriller'));

  const continueWatchingItems = watchHistory
    .map((h) => MOCK_MEDIA_ITEMS.find((m) => m.id === h.mediaId))
    .filter(Boolean) as typeof MOCK_MEDIA_ITEMS;

  return (
    <div className="min-h-screen bg-[#07080e] pb-24 overflow-x-hidden">
      {/* Hero Billboard */}
      <HeroBillboard media={heroMedia} />

      {/* Content Rails Container */}
      <div className="relative -mt-12 sm:-mt-20 z-20 space-y-6 sm:space-y-8">
        {/* Continue Watching */}
        {continueWatchingItems.length > 0 && (
          <ContentRail
            title="Continue Watching"
            subtitle="Pick up where you left off across any neural timeline"
            items={continueWatchingItems}
            aspect="landscape"
          />
        )}

        {/* Trending Now on AIflix */}
        <ContentRail
          title="Trending Now on AIflix"
          subtitle="Top streamed generative cinema worldwide this week"
          items={trendingItems}
          aspect="portrait"
        />

        {/* Top 10 AI Movies & Series Today (with Left/Right Arrow Navigation) */}
        <TopChartRail
          title="Top 10 AI Movies & Series Today"
          subtitle="Most streamed generative productions worldwide right now"
          items={MOCK_MEDIA_ITEMS}
        />

        {/* AI Originals */}
        <ContentRail
          title="AIflix Original Productions"
          subtitle="Exclusive 4K HDR films crafted in our Creator Studio"
          items={aiOriginals}
          aspect="landscape"
        />

        {/* Deep Space & Quantum Worlds */}
        <ContentRail
          title="Deep Space & Quantum Worlds"
          subtitle="Interstellar voyages, Dyson spheres, and AI singularity"
          items={sciFiItems}
          aspect="portrait"
        />

        {/* Cyberpunk Anime */}
        <ContentRail
          title="Cyberpunk Anime & Manga Stylizations"
          subtitle="High-octane cell-shaded features and plasma katana action"
          items={animeItems}
          aspect="portrait"
        />

        {/* Psychological Thrillers */}
        <ContentRail
          title="Psychological Neural Thrillers"
          subtitle="Mind-bending dreamscapes and synthetic memory extraction"
          items={thrillerItems}
          aspect="landscape"
        />

        {/* Creator Studio CTA */}
        <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8">
          <div className="relative p-6 sm:p-10 md:p-12 rounded-3xl bg-gradient-to-r from-purple-950/80 via-[#0e1224] to-cyan-950/60 border border-purple-500/40 shadow-2xl shadow-purple-950/80 overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2.5 sm:space-y-3 max-w-xl z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-900/60 text-cyan-300 border border-purple-500/30 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> For Independent Filmmakers
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Create & Broadcast Your Own AI Films
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Turn text prompts into full 4K movies with our 9-step studio wizard. Direct scenes, generate consistent character latents, master spatial audio stems, and monetize with global subscribers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto z-10 shrink-0">
              <Button
                size="md"
                variant="cyan"
                onClick={() => navigate('/creator')}
                leftIcon={<Sparkles className="w-4 h-4 text-slate-950" />}
                className="font-bold shadow-xl"
              >
                Launch AI Studio
              </Button>
              <Button
                size="md"
                variant="outline"
                onClick={() => navigate('/pricing')}
              >
                View Plans
              </Button>
            </div>

            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -top-20 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
