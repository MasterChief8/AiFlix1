import React, { useMemo } from 'react';
import { MOCK_MEDIA_ITEMS } from '../../data/mockData';
import { ContentRail } from '../../components/streaming/ContentRail';
import { TopChartRail } from '../../components/streaming/TopChartRail';
import { HeroBillboard } from '../../components/streaming/HeroBillboard';

export const SeriesPage: React.FC = () => {
  // Filter only series from all media items
  const allSeries = useMemo(() => {
    return MOCK_MEDIA_ITEMS.filter((m) => m.type === 'series');
  }, []);

  // Top featured series for edge-to-edge carousel
  const featuredSeries = useMemo(() => {
    return allSeries.filter((s) => s.isFeatured || s.isTrending).slice(0, 5);
  }, [allSeries]);

  // Curated category rails for Series tab (matching Home tab structure)
  const trendingSeries = useMemo(() => allSeries.filter((m) => m.isTrending), [allSeries]);
  const actionThrillers = useMemo(() => allSeries.filter((m) => m.genre.includes('Action & Adventure') || m.genre.includes('Thriller & Crime')), [allSeries]);
  const sciFiSeries = useMemo(() => allSeries.filter((m) => m.genre.includes('Sci-Fi & Space')), [allSeries]);
  const dramaSeries = useMemo(() => allSeries.filter((m) => m.genre.includes('Drama')), [allSeries]);
  const comedySeries = useMemo(() => allSeries.filter((m) => m.genre.includes('Comedy')), [allSeries]);
  const documentaries = useMemo(() => allSeries.filter((m) => m.genre.includes('Documentary')), [allSeries]);
  const acclaimedSeries = useMemo(() => allSeries.filter((m) => m.ratingScore >= 4.8), [allSeries]);

  return (
    <div className="min-h-screen bg-[#06070a] pb-28 text-slate-100 overflow-x-hidden">
      {/* 1. CINEMATIC FULL-BLEED HERO CAROUSEL */}
      <HeroBillboard items={featuredSeries} />

      {/* 2. CURATED CATEGORY RAILS (Trending, Top 10 Today, Action & Thrillers, Sci-Fi, Dramas, Comedy) */}
      <div className="relative -mt-10 sm:-mt-16 z-20 space-y-2.5 sm:space-y-3.5">
        {/* Trending Series Rail with Smooth Navigation Buttons */}
        <ContentRail
          title="Trending Series"
          items={trendingSeries}
        />

        {/* Top 10 Today Rail with Metallic Rank Numbers 1-10 */}
        <TopChartRail
          title="Top 10 Today"
          items={allSeries}
        />

        {/* Action & Thrillers */}
        <ContentRail
          title="Action & Thrillers"
          items={actionThrillers}
        />

        {/* Sci-Fi & Cyberpunk */}
        {sciFiSeries.length > 0 && (
          <ContentRail
            title="Sci-Fi & Cyberpunk"
            items={sciFiSeries}
          />
        )}

        {/* Award-Winning Dramas */}
        {dramaSeries.length > 0 && (
          <ContentRail
            title="Award-Winning Dramas"
            items={dramaSeries}
          />
        )}

        {/* Comedy Series */}
        {comedySeries.length > 0 && (
          <ContentRail
            title="Comedy Series"
            items={comedySeries}
          />
        )}

        {/* Nature & Wildlife Documentaries */}
        {documentaries.length > 0 && (
          <ContentRail
            title="Nature & Wildlife Series"
            items={documentaries}
          />
        )}

        {/* Critically Acclaimed Masterpieces */}
        {acclaimedSeries.length > 0 && (
          <ContentRail
            title="Critically Acclaimed Masterpieces"
            items={acclaimedSeries}
          />
        )}
      </div>
    </div>
  );
};
