import React from "react";
import { useTranslation } from "react-i18next";

import type { HomeContentItem } from "../hooks/useHomeContent";
import InteractiveMap from "./InteractiveMap";

interface MapSectionProps {
  data?: HomeContentItem;
}

const MapSection: React.FC<MapSectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const title = data?.title || t("map.title");
  const subtitle = data?.subtitle || t("map.subtitle");
  const description = data?.description || t("map.desc");

  return (
    <section className="relative py-24 bg-white dark:bg-black transition-colors duration-700 overflow-hidden border-t border-gray-100 dark:border-white/5">
      
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Compact Header */}
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
          <div className="inline-flex items-center space-x-3 px-5 py-1.5 bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-full border border-gray-100 dark:border-white/10 shadow-sm">
            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
            <span className="text-gray-500 dark:text-gray-300 font-black tracking-[0.4em] uppercase text-[10px]">
              {subtitle}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
            <span className="inline-block bg-gradient-to-b from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 via-white to-green-600 mx-auto rounded-full"></div>
        </div>

        {/* Real Interactive Map Showcase */}
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-4 md:p-8 h-[600px] md:h-[750px]">
            <InteractiveMap />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
