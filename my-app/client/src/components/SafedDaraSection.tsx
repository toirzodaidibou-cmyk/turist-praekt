import React from "react";
import { useTranslation } from "react-i18next";
import { Snowflake, MapPin, ArrowRight } from "lucide-react";
import safedDaraImg from "../assets/safed_dara.png";
import type { HomeContentItem } from "../hooks/useHomeContent";

interface SafedDaraSectionProps {
  data?: HomeContentItem;
}

const SafedDaraSection: React.FC<SafedDaraSectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const title = data?.title || t("safeddara.title");
  const subtitle = data?.subtitle || t("safeddara.subtitle");
  const description = data?.description || t("safeddara.description");
  const image = data?.images && data.images[0]
    ? (data.images[0].startsWith('http') || data.images[0].startsWith('data:') ? data.images[0] : `http://localhost:5000${data.images[0]}`)
    : safedDaraImg;

  return (
    <section className="relative py-32 bg-slate-50 dark:bg-gray-900 transition-colors duration-500 overflow-hidden">
      
      {/* Decorative Snowflakes (Background) */}
      <div className="absolute top-20 left-10 text-blue-200/20 dark:text-blue-500/5 animate-spin-slow">
        <Snowflake size={120} />
      </div>
      <div className="absolute bottom-20 right-10 text-blue-200/20 dark:text-blue-500/5 animate-bounce-slow">
        <Snowflake size={80} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side (Fresh & Large) */}
          <div className="w-full lg:w-1/2 group relative">
            <div className="absolute -inset-4 bg-white/50 dark:bg-blue-500/5 blur-2xl rounded-[4rem] group-hover:bg-white/80 dark:group-hover:bg-blue-500/10 transition-all duration-700"></div>
            
            <div className="relative rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.3)]">
              <img 
                src={image} 
                alt={title} 
                className="w-full h-[500px] md:h-[650px] object-cover transform transition-transform duration-[2s] group-hover:scale-110"
              />
              
              {/* Image Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-10 left-10 bg-white/20 backdrop-blur-2xl border border-white/30 px-6 py-4 rounded-3xl flex items-center space-x-3 text-white transform group-hover:-translate-y-2 transition-transform duration-500">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80">{t("safeddara.location_label")}</p>
                  <p className="text-sm font-bold">{t("safeddara.location_value")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side (Elegant & Inspiring) */}
          <div className="w-full lg:w-1/2 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 px-5 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.3em] border border-blue-200/50 dark:border-blue-700/30 animate-fade-in">
                <Snowflake size={14} />
                <span>{subtitle}</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white leading-[1.05] tracking-tight">
                {title}
              </h2>
            </div>

            <div className="relative">
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed font-light first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-blue-600">
                {description}
              </p>
            </div>

            {/* Features list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {(data?.items && data.items.length > 0 ? data.items : [
                { title: t("safeddara.skiing"), icon: "⛷️" },
                { title: t("safeddara.cable_car"), icon: "🚠" }
              ]).map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4 group/item cursor-default">
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-lg group-hover/item:bg-blue-600 group-hover/item:text-white transition-all duration-300">
                    {item.icon || (idx === 0 ? "⛷️" : "🚠")}
                  </div>
                  <span className="font-bold text-gray-700 dark:text-gray-300">{item.title}</span>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <button className="group relative flex items-center space-x-4 bg-gray-900 dark:bg-blue-600 text-white px-12 py-6 rounded-[2rem] font-black uppercase tracking-widest text-xs overflow-hidden shadow-[0_20px_50px_rgba(37,99,235,0.2)] transition-all duration-500 hover:-translate-y-2">
                <span className="relative z-10">{t("safeddara.button")}</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                <div className="absolute inset-0 bg-blue-600 dark:bg-blue-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SafedDaraSection;
