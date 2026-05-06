import React from "react";
import { useTranslation } from "react-i18next";
import flagImg from "../assets/парчам.png";
import emblemImg from "../assets/нишон.png";
import type { HomeContentItem } from "../hooks/useHomeContent";

interface FlagSectionProps {
  data?: HomeContentItem;
}

const FlagSection: React.FC<FlagSectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const title = data?.title || t("symbols.title");
  const subtitle = data?.subtitle || t("symbols.subtitle");

  const defaultItems = [
    {
      image: emblemImg,
      title: t("symbols.emblem.title"),
      text: t("symbols.emblem.text"),
    },
    {
      image: flagImg,
      title: t("symbols.flag.title"),
      text: t("symbols.flag.text"),
    }
  ];

  const items = data?.items && data.items.length > 0
    ? data.items.map((item, i) => ({
        image: item.image ? (item.image.startsWith('http') || item.image.startsWith('data:') ? item.image : `http://localhost:5000${item.image}`) : (i === 0 ? emblemImg : flagImg),
        title: item.title || '',
        text: item.description || '',
      }))
    : defaultItems;

  return (
    <section className="relative py-24 bg-white dark:bg-black transition-colors duration-700 overflow-hidden border-t border-gray-50 dark:border-white/5">
      
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-green-600/5 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Compact Header */}
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
          <div className="inline-flex items-center space-x-3 px-5 py-1.5 bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-full border border-gray-100 dark:border-white/10 shadow-sm">
            <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
            <span className="text-gray-500 dark:text-gray-300 font-black tracking-[0.4em] uppercase text-[10px]">
              {subtitle}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
            <span className="inline-block bg-gradient-to-b from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-green-600 mx-auto rounded-full"></div>
        </div>

        {/* Grid of Symbols */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {items.map((item, idx) => (
            <div key={idx} className="group relative">
              <div className="relative z-10 w-full h-full p-6 md:p-10 rounded-[2rem] bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-gray-100 dark:border-white/10 transition-all duration-700 hover:shadow-xl">
                <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center mb-8 bg-gray-50/50 dark:bg-black/20 rounded-[2rem] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>

                <div className="space-y-4 text-center">
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white leading-tight uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-light max-w-md mx-auto">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlagSection;
