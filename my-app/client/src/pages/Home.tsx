import React from 'react';
import Hero from '../components/Hero';
import HistorySection from '../components/HistorySection';
import BeautySection from '../components/BeautySection';
import VideoShowcase from '../components/VideoShowcase';
import SafedDaraSection from '../components/SafedDaraSection';
import LandmarksSection from '../components/LandmarksSection';
import FlagSection from '../components/FlagSection';
import HeroesSection from '../components/HeroesSection';
import MapSection from '../components/MapSection';
import { useHomeContent } from '../hooks/useHomeContent';

const Home = () => {
  const { getSection, loading } = useHomeContent();

  console.log('Home rendering, loading:', loading);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white dark:bg-gray-950">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 font-bold uppercase tracking-widest text-xs animate-pulse">Loading Tajik Wonders...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Hero Swiper */}
      <Hero data={getSection('hero')} />
      
      {/* Section 2: History Presentation */}
      <HistorySection data={getSection('history')} />

      {/* Section 3: Beauty Cards */}
      <BeautySection data={getSection('beauty')} />

      {/* Section 4: Video Showcase */}
      <VideoShowcase data={getSection('videoShowcase')} />

      {/* Section 5: Safed Dara Presentation */}
      <SafedDaraSection data={getSection('safedDara')} />

      {/* Section 6: Cultural Landmarks (Museum & Independence Square) */}
      <LandmarksSection data={getSection('landmarks')} />

      {/* Section 7: National Symbols (Flag & Emblem) */}
      <FlagSection data={getSection('flag')} />

      {/* Section 8: National Heroes & Famous Figures */}
      <HeroesSection data={getSection('heroes')} />

      {/* Section 9: Map of Tajikistan */}
      <MapSection data={getSection('map')} />

      {/* More sections will follow only as requested */}
    </div>
  );
};

export default Home;