import React from "react";
import { useTranslation } from "react-i18next";
import somoniImg from "../assets/hero_somoni.png";
import rudakiImg from "../assets/hero_rudaki.png";
import ferdowsiImg from "../assets/hero_ferdowsi.png";
import ghafurovImg from "../assets/hero_ghafurov.png";
import ayniImg from "../assets/САДИРДИНйни.png";
import tursunzodaImg from "../assets/мирзотурсунзода.png";
import type { HomeContentItem } from "../hooks/useHomeContent";

interface HeroesSectionProps {
  data?: HomeContentItem;
}

const HeroesSection: React.FC<HeroesSectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const title = data?.title || t("heroes.title");
  const subtitle = data?.subtitle || t("heroes.subtitle");

  const defaultHeroes = [
    { id: "somoni", img: somoniImg },
    { id: "rudaki", img: rudakiImg },
    { id: "ferdowsi", img: ferdowsiImg },
    { id: "ghafurov", img: ghafurovImg },
    { id: "ayni", img: ayniImg },
    { id: "tursunzoda", img: tursunzodaImg }
  ];

  const heroes = data?.items && data.items.length > 0
    ? data.items.map((item, i) => ({
        id: `hero-${i}`,
        img: item.image ? (item.image.startsWith('http') || item.image.startsWith('data:') ? item.image : `http://localhost:5000${item.image}`) : (defaultHeroes[i]?.img || somoniImg),
        name: item.title || '',
        desc: item.description || '',
        role: item.link || ''
      }))
    : defaultHeroes.map(h => ({
        ...h,
        name: t(`heroes.${h.id}.name`),
        desc: t(`heroes.${h.id}.desc`),
        role: t(`heroes.${h.id}.role`)
      }));

  return (
    <section className="relative py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-700 overflow-hidden">
      
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Compact Header */}
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
          <div className="inline-flex items-center space-x-3 px-5 py-1.5 bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-full border border-gray-100 dark:border-white/10 shadow-sm">
            <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full"></span>
            <span className="text-gray-500 dark:text-gray-300 font-black tracking-[0.4em] uppercase text-[10px]">
              {subtitle}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
            <span className="inline-block bg-gradient-to-b from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 via-white to-green-600 mx-auto rounded-full"></div>
        </div>

        {/* Heroes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {heroes.map((hero, index) => (
            <div 
              key={hero.id}
              className="group relative bg-white dark:bg-white/5 rounded-[2rem] border border-gray-100 dark:border-white/10 overflow-hidden transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
            >
              {/* Image Container */}
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img 
                  src={hero.img} 
                  alt={hero.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Floating Role Badge */}
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="px-3 py-1 bg-yellow-500/20 backdrop-blur-md border border-yellow-500/30 rounded-full text-yellow-500 text-[10px] font-black uppercase tracking-widest">
                    {hero.role}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-yellow-600 transition-colors">
                  {hero.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-light">
                  {hero.desc}
                </p>
                
                {/* Subtle Action Link */}
                <div className="pt-4 flex items-center space-x-2 text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  <div className="w-6 h-[1px] bg-current"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest">{t("heroes.legacy")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroesSection;
