import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

// Import images
import pamir from "../assets/pamir.png";
import iskanderkul from "../assets/iskanderkul.png";
import panj from "../assets/panj.png";
import fann from "../assets/fann.png";
import dushanbe from "../assets/dushanbe.png";

import type { HomeContentItem } from "../hooks/useHomeContent";

interface HeroProps {
  data?: HomeContentItem;
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const defaultSlides = [
    { image: pamir, key: "slide1" },
    { image: iskanderkul, key: "slide2" },
    { image: panj, key: "slide3" },
    { image: fann, key: "slide4" },
    { image: dushanbe, key: "slide5" },
  ];

  let slides = [];
  
  if (data?.images && data.images.length > 0) {
    slides = data.images.map((img, i) => ({
      image: img.startsWith('http') || img.startsWith('data:') ? img : `http://localhost:5000${img}`,
      title: data.items?.[i]?.title || data.title || t(`hero.slide${(i%5)+1}.title`),
      subtitle: data.items?.[i]?.description || data.subtitle || t(`hero.slide${(i%5)+1}.subtitle`)
    }));
  } else {
    slides = defaultSlides.map(s => ({
      image: s.image,
      title: data?.title || t(`hero.${s.key}.title`),
      subtitle: data?.subtitle || t(`hero.${s.key}.subtitle`)
    }));
  }

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative h-full w-full">
            {/* Background Image with Zoom Effect */}
            <div className="absolute inset-0 z-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover transform scale-110 animate-slow-zoom"
              />
              {/* Dynamic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/70 z-10"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
              <div className="max-w-4xl backdrop-blur-[2px] p-8 rounded-3xl">
                <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tight drop-shadow-2xl opacity-0 animate-fade-in-up">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-3xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed opacity-0 animate-fade-in-up animation-delay-200">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up animation-delay-400">
                  <button 
                    onClick={() => navigate("/places")}
                    className="group relative overflow-hidden bg-blue-600 text-white font-bold py-4 px-10 rounded-full shadow-2xl transition-all duration-300 hover:shadow-blue-500/40"
                  >
                    <span className="relative z-10">{t("common.explore")}</span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                  </button>
                  <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold py-4 px-10 rounded-full hover:bg-white/20 transition-all duration-300">
                    {t("common.about")}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center text-white/70 animate-bounce cursor-pointer">
        <span className="text-[10px] uppercase tracking-[0.3em] mb-2 font-bold">{t("common.scroll")}</span>
        <ChevronDown size={20} />
      </div>

      {/* Decorative side indicators */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col space-y-10">
        <div className="w-1 h-20 bg-white/20 rounded-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-500 rounded-full animate-pulse"></div>
        </div>
        <span className="text-white/20 text-xs font-bold [writing-mode:vertical-lr] uppercase tracking-[0.5em]">{t("common.discovery")}</span>
      </div>
    </section>
  );
};

export default Hero;
