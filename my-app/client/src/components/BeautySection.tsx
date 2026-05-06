import React from "react";
import { useTranslation } from "react-i18next";

// Import images
import mountainImg from "../assets/pamir.png";
import riverImg from "../assets/panj.png";
import lakeImg from "../assets/iskanderkul.png";
import historyImg from "../assets/history.png";

import type { HomeContentItem } from "../hooks/useHomeContent";

interface BeautySectionProps {
  data?: HomeContentItem;
}

const BeautySection: React.FC<BeautySectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const title = data?.title || t("beauty.title");
  const subtitle = data?.subtitle || t("beauty.subtitle");

  const defaultWonders = [
    {
      id: "mountains",
      image: mountainImg,
      title: t("beauty.mountains.title"),
      text: t("beauty.mountains.text"),
      icon: "🏔️",
      tag: t("beauty.tag.nature")
    },
    {
      id: "rivers",
      image: riverImg,
      title: t("beauty.rivers.title"),
      text: t("beauty.rivers.text"),
      icon: "💧",
      tag: t("beauty.tag.adventure")
    },
    {
      id: "lakes",
      image: lakeImg,
      title: t("beauty.lakes.title"),
      text: t("beauty.lakes.text"),
      icon: "🌊",
      tag: t("beauty.tag.scenic")
    },
    {
      id: "history",
      image: historyImg,
      title: t("beauty.history.title"),
      text: t("beauty.history.text"),
      icon: "🏛️",
      tag: t("beauty.tag.culture")
    }
  ];

  const wonders = data?.items && data.items.length > 0
    ? data.items.map((item, i) => ({
        id: `item-${i}`,
        image: item.image ? (item.image.startsWith('http') || item.image.startsWith('data:') ? item.image : `http://localhost:5000${item.image}`) : defaultWonders[i % 4].image,
        title: item.title || '',
        text: item.description || '',
        icon: item.icon || defaultWonders[i % 4].icon,
        tag: item.link || defaultWonders[i % 4].tag // using link field for tag for now or link
      }))
    : defaultWonders;

  return (
    <section className="relative py-32 bg-gray-50 dark:bg-gray-900 transition-colors duration-500 overflow-hidden">
      
      {/* Abstract Background Elements (Uniform with other sections) */}
      <div className="absolute top-0 left-0 w-1/4 h-1/4 bg-blue-100/50 dark:bg-blue-900/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-green-100/50 dark:bg-green-900/5 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-24 space-y-6">
          <span className="text-blue-600 dark:text-blue-400 font-black tracking-[0.4em] uppercase text-xs">
            {subtitle}
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-tight">
            {title}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-xl font-light max-w-2xl mx-auto">
            {t("beauty.description")}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {wonders.map((wonder, index) => (
            <div 
              key={wonder.id}
              className="group relative h-[550px] rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-4 opacity-0 animate-fade-in-up"
              style={{ 
                animationDelay: index === 0 || index === 3 ? "0ms" : "250ms", 
                animationFillMode: 'forwards' 
              }}
            >
              {/* Background Image Container */}
              <div className="absolute inset-0">
                <img 
                  src={wonder.image} 
                  alt={wonder.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-125"
                />
                {/* Multi-layered Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Tag */}
              <div className="absolute top-8 left-8">
                <span className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black uppercase tracking-widest text-white">
                  {wonder.tag}
                </span>
              </div>

              {/* Icon Bubble */}
              <div className="absolute top-8 right-8 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-xl transform group-hover:rotate-[360deg] transition-transform duration-700">
                {wonder.icon}
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="flex flex-col justify-end h-full">
                  {/* Title - Always visible and aligned */}
                  <h3 className="text-3xl font-black text-white leading-tight mb-4 transform transition-transform duration-500 group-hover:-translate-y-2">
                    {wonder.title}
                  </h3>
                  
                  {/* Sliding Content (Divider + Text) */}
                  <div className="space-y-4 max-h-0 group-hover:max-h-40 transition-all duration-700 overflow-hidden opacity-0 group-hover:opacity-100">
                    <div className="w-12 h-1 bg-blue-600 rounded-full transition-all duration-500 group-hover:w-24"></div>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">
                      {wonder.text}
                    </p>
                    
                    {/* Arrow Button */}
                    <div className="pt-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black shadow-lg transform hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BeautySection;
