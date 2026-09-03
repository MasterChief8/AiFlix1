import React, { useMemo } from 'react';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { ContentRail } from '../../components/streaming/ContentRail';
import { TopChartRail } from '../../components/streaming/TopChartRail';
import { HeroBillboard } from '../../components/streaming/HeroBillboard';

export const MoviesPage: React.FC = () => {
  // Filter only movies from all media items
  const allMovies = useMemo(() => {
    return MOCK_MEDIA_ITEMS.filter((m) => m.type === 'movie');
  }, []);

  // Top featured movies for edge-to-edge billboard carousel
  const featuredMovies = useMemo(() => {
    return allMovies.filter((m) => m.isFeatured || m.isTrending).slice(0, 5);
  }, [allMovies]);

  // Curated category rails for Movies tab (matching Home tab structure)
  const trendingMovies = useMemo(() => allMovies.filter((m) => m.isTrending), [allMovies]);
  const actionThrillers = useMemo(() => allMovies.filter((m) => m.genre.includes('Action & Adventure') || m.genre.includes('Thriller & Crime')), [allMovies]);
  const sciFiMovies = useMemo(() => allMovies.filter((m) => m.genre.includes('Sci-Fi & Space')), [allMovies]);
  const comedyMovies = useMemo(() => allMovies.filter((m) => m.genre.includes('Comedy')), [allMovies]);
  const romanceDrama = useMemo(() => allMovies.filter((m) => m.genre.includes('Romance') || m.genre.includes('Drama')), [allMovies]);
  const documentaries = useMemo(() => allMovies.filter((m) => m.genre.includes('Documentary')), [allMovies]);
  const acclaimedMovies = useMemo(() => allMovies.filter((m) => m.ratingScore >= 4.7), [allMovies]);

  return (
    <div className="min-h-screen bg-[#06070a] pb-28 text-slate-100 overflow-x-hidden">
      {/* 1. CINEMATIC FULL-BLEED HERO CAROUSEL */}
      <HeroBillboard items={featuredMovies} />

      {/* 2. CURATED CATEGORY RAILS (Trending, Top 10 Today, Action & Thrillers, Sci-Fi, Comedy, Romance, Documentary) */}
      <div className="relative -mt-10 sm:-mt-16 z-20 space-y-2.5 sm:space-y-3.5">
        {/* Trending Movies Rail with Smooth Navigation Buttons */}
        <ContentRail
          title="Trending Movies"
          items={trendingMovies}
        />

        {/* Top 10 Today Rail with Metallic Rank Numbers 1-10 */}
        <TopChartRail
          title="Top 10 Today"
          items={allMovies}
        />

        {/* Action & Thrillers */}
        <ContentRail
          title="Action & Thrillers"
          items={actionThrillers}
        />

        {/* Sci-Fi & Space Blockbusters */}
        {sciFiMovies.length > 0 && (
          <ContentRail
            title="Sci-Fi & Space Blockbusters"
            items={sciFiMovies}
          />
        )}

        {/* Comedy Blockbusters */}
        {comedyMovies.length > 0 && (
          <ContentRail
            title="Comedy Blockbusters"
            items={comedyMovies}
          />
        )}

        {/* Romance & Drama */}
        {romanceDrama.length > 0 && (
          <ContentRail
            title="Romance & Drama"
            items={romanceDrama}
          />
        )}

        {/* Documentary & Real Life */}
        {documentaries.length > 0 && (
          <ContentRail
            title="Documentaries & Nature"
            items={documentaries}
          />
        )}

        {/* Critically Acclaimed Cinema */}
        {acclaimedMovies.length > 0 && (
          <ContentRail
            title="Critically Acclaimed Cinema"
            items={acclaimedMovies}
          />
        )}
      </div>
    </div>
  );
};
