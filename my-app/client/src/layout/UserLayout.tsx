import React, { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Sun, Moon, Globe, Menu, X, Instagram, Facebook, Twitter, Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import TouristToolbox from "../components/TouristToolbox";

const UserLayout: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Sync React state with the class already applied by index.html script
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const newDarkState = !isDark;
    setIsDark(newDarkState);
    document.documentElement.classList.toggle("dark", newDarkState);
    localStorage.setItem("theme", newDarkState ? "dark" : "light");
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const languages = [
    { code: "tg", name: "Тоҷикӣ" },
    { code: "en", name: "English" },
    { code: "ru", name: "Русский" },
    { code: "uz", name: "O'zbek" },
    { code: "zh", name: "中文" },
    { code: "de", name: "Deutsch" },
    { code: "fr", name: "Français" },
    { code: "tr", name: "Türkçe" },
    { code: "ky", name: "Кыргызча" },
    { code: "hi", name: "हिन्दी" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-500 font-sans selection:bg-blue-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-2xl border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 h-20 flex justify-between items-center">
          <Link to="/" className="text-3xl font-black bg-gradient-to-r from-gray-900 via-gray-700 to-brand-gold dark:from-white dark:via-gray-300 dark:to-brand-gold bg-clip-text text-transparent tracking-tighter">
            TajikWonders
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-sm font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">{t("common.home")}</Link>
            <Link to="/about" className="text-sm font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">{t("common.about")}</Link>
            <Link to="/places" className="text-sm font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">{t("common.places")}</Link>
            
            <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-100 dark:border-gray-800">
              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme} 
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md transition-all group"
              >
                {isDark ? (
                  <Sun size={20} className="text-blue-500 transition-transform" />
                ) : (
                  <Moon size={20} className="text-blue-600 transition-transform" />
                )}
              </button>

              {/* Language Switcher */}
              <div className="relative group">
                <button className="w-11 h-11 flex items-center justify-center rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md transition-all">
                  <span className="text-xl leading-none">
                    {{
                      tg: '🇹🇯', en: '🇺🇸', ru: '🇷🇺', uz: '🇺🇿', zh: '🇨🇳',
                      de: '🇩🇪', fr: '🇫🇷', tr: '🇹🇷', ky: '🇰🇬', hi: '🇮🇳'
                    }[i18n.language] || '🌐'}
                  </span>
                </button>
                
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-gray-900 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 translate-y-1 group-hover:translate-y-0 overflow-hidden">
                  <div className="py-2 grid grid-cols-1 max-h-80 overflow-y-auto">
                    {[
                      { code: "tg", name: "Тоҷикӣ", flag: "🇹🇯" },
                      { code: "en", name: "English", flag: "🇺🇸" },
                      { code: "ru", name: "Русский", flag: "🇷🇺" },
                      { code: "uz", name: "O'zbek", flag: "🇺🇿" },
                      { code: "zh", name: "中文", flag: "🇨🇳" },
                      { code: "de", name: "Deutsch", flag: "🇩🇪" },
                      { code: "fr", name: "Français", flag: "🇫🇷" },
                      { code: "tr", name: "Türkçe", flag: "🇹🇷" },
                      { code: "ky", name: "Кыргызча", flag: "🇰🇬" },
                      { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
                    ].map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`px-4 py-2.5 text-left flex items-center space-x-3 hover:bg-gray-50 dark:hover:bg-blue-600/10 transition-colors ${i18n.language === lang.code ? 'text-blue-600 bg-gray-50 dark:bg-blue-600/5' : 'text-gray-600 dark:text-gray-400'}`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="text-xs font-bold">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="/places" className="h-11 px-6 flex items-center justify-center bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 ml-2">
                {t("common.explore")}
              </Link>
            </div>
          </nav>

          <button className="md:hidden p-3 bg-gray-50 dark:bg-gray-900 rounded-xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* WOW Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[60] bg-white/95 dark:bg-gray-950/95 backdrop-blur-2xl animate-in fade-in zoom-in duration-300">
            {/* National Accent Lines */}
            <div className="absolute top-0 left-0 w-full h-1.5 flex">
              <div className="flex-1 h-full bg-red-600"></div>
              <div className="flex-1 h-full bg-white dark:bg-gray-400"></div>
              <div className="flex-1 h-full bg-green-600"></div>
            </div>

            <div className="container mx-auto px-8 pt-32 h-full flex flex-col">
              {/* Decorative Background Symbol */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] dark:opacity-[0.07] pointer-events-none">
                <span className="text-[60vw] font-black">TJ</span>
              </div>

              <nav className="flex flex-col space-y-8 relative z-10">
                {[
                  { name: t("common.home"), path: "/" },
                  { name: t("common.about"), path: "/about" },
                  { name: t("common.places"), path: "/places" },
                  { name: t("common.contact"), path: "/contact" }
                ].map((item, i) => (
                  <Link 
                    key={item.path}
                    to={item.path} 
                    onClick={() => setIsMenuOpen(false)} 
                    className="group flex items-center space-x-6 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'forwards' }}
                  >
                    <span className="text-4xl sm:text-5xl font-black tracking-tighter group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </span>
                    <div className="h-1 w-0 bg-blue-600 group-hover:w-12 transition-all duration-500 rounded-full"></div>
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pb-16 space-y-12 relative z-10">
                {/* Theme & Language Selectors */}
                <div className="grid grid-cols-2 gap-4 opacity-0 animate-fade-in-up [animation-delay:400ms] [animation-fill-mode:forwards]">
                  <button 
                    onClick={toggleTheme} 
                    className="flex items-center justify-between p-5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[2rem] transition-all hover:bg-gray-200 dark:hover:bg-white/10"
                  >
                    <span className="text-sm font-black uppercase tracking-widest">{isDark ? "Light" : "Dark"}</span>
                    {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-600" />}
                  </button>
                  
                  <div className="relative">
                    <select 
                      value={i18n.language} 
                      onChange={(e) => changeLanguage(e.target.value)}
                      className="w-full appearance-none p-5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-[2rem] text-sm font-black uppercase tracking-widest focus:outline-none"
                    >
                      {languages.map(lang => (
                        <option key={lang.code} value={lang.code} className="text-black">{lang.name}</option>
                      ))}
                    </select>
                    <Globe size={18} className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
                  </div>
                </div>

                {/* Socials in Menu */}
                <div className="flex justify-center space-x-6 opacity-0 animate-fade-in-up [animation-delay:500ms] [animation-fill-mode:forwards]">
                  {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                    <a key={i} href="#" className="p-4 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-400 hover:text-blue-600 transition-all">
                      <Icon size={24} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Close Button Inside Menu */}
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 p-4 bg-gray-100 dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10"
            >
              <X size={24} />
            </button>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="relative bg-white dark:bg-gray-950 pt-24 pb-12 transition-colors duration-700 overflow-hidden">
        {/* National Color Accents (Subtle Top Border) */}
        <div className="absolute top-0 left-0 w-full h-[2px] flex opacity-50">
          <div className="flex-1 h-full bg-red-600"></div>
          <div className="flex-1 h-full bg-gray-200 dark:bg-gray-700"></div>
          <div className="flex-1 h-full bg-green-600"></div>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-600/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
            
            {/* Column 1: Brand & Mission */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <Link to="/" className="text-4xl font-black bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 bg-clip-text text-transparent tracking-tighter">
                  TajikWonders
                </Link>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-sm font-medium">
                  {t("footer.mission")}
                </p>
              </div>
              
              {/* Trust Badge / Sponsor */}
              <div className="inline-flex items-center gap-4 px-5 py-3 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl shadow-sm">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-black">TW</div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 leading-none mb-1">Official Project</p>
                  <p className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight">Toirzodaho</p>
                </div>
              </div>
            </div>

            {/* Column 2: Explore */}
            <div className="lg:col-span-2 space-y-6">
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">{t("footer.explore")}</h4>
              <ul className="space-y-4">
                <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold text-sm block transform hover:translate-x-1">{t("common.home")}</Link></li>
                <li><Link to="/places" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold text-sm block transform hover:translate-x-1">{t("common.places")}</Link></li>
                <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold text-sm block transform hover:translate-x-1">{t("common.about")}</Link></li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="lg:col-span-2 space-y-6">
              <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">{t("footer.connect")}</h4>
              <ul className="space-y-4">
                <li><a href="https://t.me/idiboytoirzoda" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold text-sm block transform hover:translate-x-1">Telegram</a></li>
                <li><a href="https://www.instagram.com/toirzodaho01___" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold text-sm block transform hover:translate-x-1">Instagram</a></li>
                <li><a href="tel:+992002681515" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-all font-bold text-sm block transform hover:translate-x-1">+992 00 268 1515</a></li>
              </ul>
            </div>

            {/* Column 4: Newsletter/Social Icons */}
            <div className="lg:col-span-3 space-y-8">
              <div className="space-y-6 text-center lg:text-left">
                <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">Join Discovery</h4>
                <div className="flex justify-center lg:justify-start gap-4">
                  {[
                    { icon: Send, link: "https://t.me/idiboytoirzoda", color: "hover:bg-blue-500" },
                    { icon: Instagram, link: "https://www.instagram.com/toirzodaho01___", color: "hover:bg-pink-600" },
                    { icon: MessageCircle, link: "https://wa.me/992002681515", color: "hover:bg-green-600" }
                  ].map((social, i) => (
                    <a 
                      key={i} 
                      href={social.link} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-xl flex items-center justify-center text-gray-400 transition-all duration-500 transform hover:-translate-y-2 hover:text-white hover:shadow-xl ${social.color}`}
                    >
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer Section */}
          <div className="pt-10 border-t border-gray-100 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                &copy; {new Date().getFullYear()} TajikWonders
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
                {t("footer.copyright")}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
              <Link to="/privacy" className="hover:text-blue-600 transition-colors">{t("footer.privacy")}</Link>
              <Link to="/terms" className="hover:text-blue-600 transition-colors">{t("footer.terms")}</Link>
            </div>
          </div>
        </div>
      </footer>
      <TouristToolbox />
    </div>
  );
};

export default UserLayout;
