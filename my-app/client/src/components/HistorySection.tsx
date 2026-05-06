import React from "react";
import { useTranslation } from "react-i18next";
import historyImg from "../assets/history.png";
import type { HomeContentItem } from "../hooks/useHomeContent";

interface HistorySectionProps {
  data?: HomeContentItem;
}

const HistorySection: React.FC<HistorySectionProps> = ({ data }) => {
  const { t } = useTranslation();

  const title = data?.title || t("history.title");
  const subtitle = data?.subtitle || t("history.subtitle");
  const description = data?.description || t("history.description");
  const image = data?.images && data.images[0]
    ? (data.images[0].startsWith('http') || data.images[0].startsWith('data:') ? data.images[0] : `http://localhost:5000${data.images[0]}`)
    : historyImg;

  return (
    <section className="relative py-32 bg-white dark:bg-gray-950 transition-colors duration-500 overflow-hidden">
      
      {/* Abstract Background Elements (Uniform with CTA) */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50/50 dark:bg-blue-900/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-green-50/50 dark:bg-green-900/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
          
          {/* Image Side (Uniform Rounding) */}
          <div className="w-full lg:w-1/2 relative group">
            {/* Decorative Frame */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-blue-600/30 rounded-tl-[3rem]"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-4 border-r-4 border-green-600/30 rounded-br-[3rem]"></div>
            
            <div className="relative rounded-[3rem] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.15)] dark:shadow-[0_30px_70px_rgba(0,0,0,0.4)]">
              <img 
                src={image} 
                alt={title} 
                className="w-full h-[500px] md:h-[650px] object-cover group-hover:scale-110 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-transparent to-transparent"></div>
              
              {/* Info Badge (Uniform with CTA style) */}
              <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2.5rem] text-white max-w-[200px] transform group-hover:-translate-y-2 transition-transform duration-500">
                <p className="text-4xl font-black mb-1">3000+</p>
                <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-80">{t("history.years_legacy")}</p>
              </div>
            </div>
          </div>

          {/* Text Side (Uniform Animations) */}
          <div className="w-full lg:w-1/2 space-y-10 group/text">
            <div className="space-y-6 transform transition-transform duration-700 group-hover/text:-translate-y-2">
              <span className="flex items-center space-x-4 text-blue-600 dark:text-blue-400 font-black tracking-[0.4em] uppercase text-xs">
                <span className="w-12 h-px bg-blue-600"></span>
                <span>{subtitle}</span>
              </span>
              <h2 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white leading-[1.05] tracking-tight">
                {title}
              </h2>
            </div>

            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light italic border-l-4 border-blue-600/20 pl-8">
              {description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              {(data?.items && data.items.length > 0 ? data.items : [
                { title: t("history.silk_road"), description: t("history.trade_hub"), icon: "🏛️" },
                { title: t("history.empires"), description: t("history.royal_legacy"), icon: "👑" }
              ]).map((item, idx) => (
                <div key={idx} className="flex items-center space-x-5 group/item">
                  <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-2xl group-hover/item:scale-110 group-hover/item:bg-blue-600 group-hover/item:text-white transition-all duration-300 shadow-sm">
                    {item.icon || (idx === 0 ? "🏛️" : "👑")}
                  </div>
                  <div>
                    <h4 className="font-black dark:text-white uppercase text-xs tracking-widest">{item.title}</h4>
                    <p className="text-sm text-gray-500 font-bold">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 opacity-0 translate-y-10 group-hover/text:opacity-100 group-hover/text:translate-y-0 transition-all duration-700">
              <button className="relative px-12 py-5 bg-gray-900 dark:bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs overflow-hidden group/btn shadow-2xl transition-transform hover:-translate-y-1">
                <span className="relative z-10">{t("history.button")}</span>
                <div className="absolute inset-0 bg-blue-600 dark:bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HistorySection;
