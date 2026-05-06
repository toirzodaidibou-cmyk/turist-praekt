import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Play, Volume2, VolumeX, Sparkles } from "lucide-react";

// Import videos
import v1 from "../assets/idiboy1mp4.mp4";
import v2 from "../assets/idiboy2mp4.mp4";
import v3 from "../assets/idiboy3mp4.mp4";
import v4 from "../assets/idiboy4.mp4";
import v5 from "../assets/idiboy5.mp4";
import v6 from "../assets/idiboy6.mp4";
import v7 from "../assets/idiboy7.mp4";
import v8 from "../assets/idiboy8.mp4";

import type { HomeContentItem } from "../hooks/useHomeContent";

interface VideoShowcaseProps {
  data?: HomeContentItem;
}

const VideoShowcase: React.FC<VideoShowcaseProps> = ({ data }) => {
  const { t } = useTranslation();
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ [key: string]: number }>({});
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const sectionRef = useRef<HTMLElement | null>(null);

  const title = data?.title || t("videos.title");
  const subtitle = data?.subtitle || t("videos.subtitle");
  const subtitleDesc = data?.description || t("videos.subtitle_desc");

  // Auto-mute when section is out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setUnmutedId(null);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

    const defaultVideos = [
    { id: "v1", src: v1, title: t("videos.v1.title"), text: t("videos.v1.text"), color: "from-blue-600" },
    { id: "v2", src: v2, title: t("videos.v2.title"), text: t("videos.v2.text"), color: "from-emerald-600" },
    { id: "v3", src: v3, title: t("videos.v3.title"), text: t("videos.v3.text"), color: "from-cyan-600" },
    { id: "v4", src: v4, title: t("videos.v4.title"), text: t("videos.v4.text"), color: "from-purple-600" },
    { id: "v5", src: v5, title: t("videos.v5.title"), text: t("videos.v5.text"), color: "from-amber-600" },
    { id: "v6", src: v6, title: t("videos.v6.title"), text: t("videos.v6.text"), color: "from-rose-600" },
    { id: "v7", src: v7, title: t("videos.v7.title"), text: t("videos.v7.text"), color: "from-indigo-600" },
    { id: "v8", src: v8, title: t("videos.v8.title"), text: t("videos.v8.text"), color: "from-orange-600" },
  ];

  const videoData = data?.videos && data.videos.length > 0
    ? data.videos.map((vid, i) => ({
        id: `vid-${i}`,
        src: vid.startsWith('http') || vid.startsWith('data:') ? vid : `http://localhost:5000${vid}`,
        title: data.items?.[i]?.title || title,
        text: data.items?.[i]?.description || subtitleDesc,
        color: i % 2 === 0 ? "from-blue-600" : "from-emerald-600"
      }))
    : defaultVideos;

  const handleVideoClick = (id: string) => {
    if (unmutedId === id) {
      setUnmutedId(null);
    } else {
      setUnmutedId(id);
    }
  };

  const handleTimeUpdate = (id: string) => {
    const video = videoRefs.current[id];
    if (video) {
      const p = (video.currentTime / video.duration) * 100;
      setProgress((prev) => ({ ...prev, [id]: p }));
    }
  };

  return (
    <section ref={sectionRef} className="relative py-40 bg-white dark:bg-gray-950 transition-colors duration-700 overflow-hidden">
      
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-5%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute middle-[50%] left-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] animate-pulse delay-700"></div>
        <div className="absolute bottom-[-5%] right-[-10%] w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Luxury Header */}
        <div className="max-w-4xl mx-auto text-center mb-24 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full border border-blue-100 dark:border-blue-800">
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-blue-600 dark:text-blue-400 font-black tracking-[0.3em] uppercase text-[10px]">
              {subtitle}
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tighter">
            {title}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-xl font-light max-w-2xl mx-auto italic">
            {subtitleDesc}
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {videoData.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => handleVideoClick(item.id)}
              className={`group relative h-[600px] rounded-[2rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)] transition-all duration-700 cursor-pointer opacity-0 animate-fade-in-up ${
                unmutedId === item.id 
                ? "scale-[1.03] -translate-y-6 ring-8 ring-blue-600/20 shadow-[0_40px_100px_rgba(37,99,235,0.25)]" 
                : "hover:-translate-y-4 hover:shadow-[0_40px_100px_rgba(0,0,0,0.15)]"
              }`}
              style={{ 
                animationDelay: `${(index % 4) * 150}ms`, 
                animationFillMode: 'forwards' 
              }}
            >
              {/* Video Element */}
              <video 
                ref={(el) => (videoRefs.current[item.id] = el)}
                onTimeUpdate={() => handleTimeUpdate(item.id)}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-125"
                autoPlay
                loop
                muted={unmutedId !== item.id}
                playsInline
              >
                <source src={item.src} type="video/mp4" />
              </video>

              {/* Overlays */}
              <div className={`absolute inset-0 bg-gradient-to-t ${item.color} via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-all duration-700`}></div>
              <div className="absolute inset-0 border-[12px] border-white/5 rounded-[2rem] pointer-events-none group-hover:border-white/10 transition-all duration-500"></div>

              {/* Controls */}
              <div className="absolute top-10 left-10 right-10 flex justify-between items-start z-30">
                <div className="px-4 py-2 bg-black/20 backdrop-blur-xl border border-white/10 rounded-full text-[10px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  {index + 1} / 08
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-all duration-500 ${unmutedId === item.id ? "bg-blue-600 scale-110 rotate-[360deg] shadow-[0_0_30px_rgba(37,99,235,0.5)]" : "bg-white/10 backdrop-blur-xl border border-white/20 opacity-0 group-hover:opacity-100"}`}>
                  {unmutedId === item.id ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-12 flex flex-col justify-end z-20">
                <div className="flex flex-col justify-end h-full">
                  <div className="mb-8 w-16 h-16 bg-white/20 backdrop-blur-2xl border border-white/30 rounded-[2rem] flex items-center justify-center text-white transform -translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1)">
                    <Play fill="white" size={28} className="ml-1" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-4xl font-black text-white leading-[1.1] tracking-tight transform group-hover:-translate-y-2 transition-transform duration-500">
                      {item.title}
                    </h3>
                    
                    <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-white transition-all duration-300 ${unmutedId === item.id ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`}
                        style={{ width: `${progress[item.id] || 0}%` }}
                      ></div>
                    </div>

                    <div className="space-y-4 max-h-0 group-hover:max-h-40 transition-all duration-700 overflow-hidden opacity-0 group-hover:opacity-100">
                      <p className="text-gray-200 text-sm leading-relaxed font-light line-clamp-3">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VideoShowcase;
