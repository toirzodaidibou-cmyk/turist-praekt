import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Star, ArrowRight } from "lucide-react";

import dushanbe from "../assets/dushanbe.png";
import fann from "../assets/fann.png";
import iskanderkul from "../assets/iskanderkul.png";
import pamir from "../assets/pamir.png";
import panj from "../assets/panj.png";
import safed_dara from "../assets/safed_dara.png";
import museum from "../assets/museum.png";
import independence_square from "../assets/independence_square.png";
import history from "../assets/history.png";

export const FALLBACK_PLACES = [
  { id: "safed_dara",       image: safed_dara,         name: "Safed Dara Resort",      address: "Takob, Tajikistan",             rating: 4.9, desc: "Premier winter ski resort and summer mountain getaway. Cable cars, pristine slopes, and stunning alpine views." },
  { id: "varzob",           image: safed_dara,         name: "Varzob Valley",           address: "Varzob District, Tajikistan",   rating: 4.8, desc: "A lush mountain river valley just 20 km from Dushanbe. Famous for resorts, fresh air, and scenic hiking trails." },
  { id: "iskanderkul",      image: iskanderkul,        name: "Lake Iskanderkul",         address: "Fann Mountains, Tajikistan",    rating: 4.8, desc: "A breathtaking turquoise alpine lake named after Alexander the Great, surrounded by dramatic rocky peaks." },
  { id: "pamir",            image: pamir,              name: "Pamir Highway",            address: "GBAO, Tajikistan",              rating: 5.0, desc: "The legendary 'Roof of the World.' One of the greatest road trips on Earth crossing 4,000m+ mountain passes." },
  { id: "hisor",            image: history,            name: "Hisor Fortress",           address: "Hisor Valley, Tajikistan",      rating: 4.5, desc: "An ancient fortress over 2,500 years old guarding the Hisor Valley. A window into Silk Road civilizations." },
  { id: "nurek",            image: fann,               name: "Nurek Reservoir",          address: "Nurek, Tajikistan",             rating: 4.7, desc: "The 'Tajik Sea' — a vast stunning reservoir formed by one of the tallest dams in the world. Floating dachas and boat tours." },
  { id: "dushanbe",         image: dushanbe,           name: "Dushanbe City",            address: "Dushanbe, Tajikistan",          rating: 4.6, desc: "The vibrant capital of Tajikistan. Home to wide boulevards, the world's tallest flagpole, museums, and lively bazaars." },
  { id: "khujand",          image: museum,             name: "Khujand",                  address: "Sughd, Tajikistan",             rating: 4.5, desc: "Tajikistan's second city. An ancient Silk Road hub with the legendary Khujand Fortress and bustling Panjshanbe Bazaar." },
  { id: "kulob",            image: pamir,              name: "Kulob",                    address: "Khatlon, Tajikistan",           rating: 4.3, desc: "A historic city in southern Tajikistan, home to the mausoleum of Mir Sayyid Ali Hamadani and rich cultural heritage." },
  { id: "istaravshan",      image: history,            name: "Istaravshan",              address: "Sughd, Tajikistan",             rating: 4.6, desc: "One of the oldest cities in Central Asia with 2,500+ years of history. Stunning mosques, bazaars, and the ancient citadel." },
  { id: "panjakent",        image: fann,               name: "Panjakent",                address: "Sughd, Tajikistan",             rating: 4.5, desc: "Known as the 'Pompeii of Central Asia.' Ancient Sogdian ruins and a gateway to the Fann Mountains." },
  { id: "seven_lakes",      image: iskanderkul,        name: "Seven Lakes (Haft Kul)",   address: "Rushon District, Tajikistan",   rating: 4.9, desc: "Seven breathtaking glacial lakes cascading down a valley, each a different shade of turquoise and emerald." },
  { id: "sarazm",           image: history,            name: "Sarazm (UNESCO)",          address: "Panjakent, Tajikistan",         rating: 4.7, desc: "A UNESCO World Heritage Site — a 5,500-year-old ancient settlement, one of the oldest in Central Asia." },
  { id: "romit",            image: safed_dara,         name: "Romit Nature Reserve",     address: "Romit, Tajikistan",             rating: 4.6, desc: "A spectacular nature reserve with dramatic gorges, crystal-clear rivers, and incredible biodiversity just east of Dushanbe." },
  { id: "wakhan",           image: pamir,              name: "Wakhan Corridor",          address: "Gorno-Badakhshan, Tajikistan",  rating: 5.0, desc: "One of the most remote and dramatic valleys on Earth, with ancient Silk Road forts and views of the Hindu Kush." },
  { id: "yagnob",           image: fann,               name: "Yagnob Valley",            address: "Zarafshan, Tajikistan",         rating: 4.7, desc: "A mystical hidden valley where descendants of ancient Sogdians still speak an unchanged 2,500-year-old language." },
  { id: "khorog",           image: pamir,              name: "Khorog",                   address: "GBAO, Tajikistan",              rating: 4.5, desc: "The capital of the Pamir region. A small but charming city set at the confluence of the Gunt and Panj rivers." },
  { id: "independence_sq",  image: independence_square,name: "Independence Square",       address: "Dushanbe, Tajikistan",          rating: 4.4, desc: "The central plaza of Dushanbe featuring the world's tallest flagpole (165m) and beautiful fountains and gardens." },
  { id: "karakul",          image: pamir,              name: "Lake Karakul",             address: "Murghab, Tajikistan",           rating: 4.8, desc: "A dramatic high-altitude salt lake at 3,900m above sea level, formed by a meteorite impact millions of years ago." },
  { id: "national_museum",  image: museum,             name: "National Museum",          address: "Dushanbe, Tajikistan",          rating: 4.3, desc: "Tajikistan's premier museum housing over 40,000 artifacts tracing the region's history from ancient times to present." },
];

const Places: React.FC = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [tourismPlaces, setTourismPlaces] = useState<any[]>(FALLBACK_PLACES);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/places");
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            const mappedData = data.map((place: any) => {
              const img = place.coverImage || (place.images && place.images[0]);
              const imgSrc = img
                ? img.startsWith('http')
                  ? img
                  : img.startsWith('/uploads')
                    ? `http://localhost:5000${img}`
                    : img
                : fann;

              return {
                id: place.slug,
                image: imgSrc,
                name: place.name,
                address: place.address,
                rating: place.rating,
                desc: place.desc
              };
            });
            setTourismPlaces(mappedData);
          }
        }
      } catch (error) {
        console.log("Backend offline — showing local data.");
      }
    };
    fetchPlaces();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 md:py-24 transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight uppercase">
            {t("places.title", "Discover Places")}
          </h1>
          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            {t("places.subtitle", "Explore the most breathtaking destinations across Tajikistan, from high-altitude lakes to ancient historical fortresses.")}
          </p>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tourismPlaces.map((place, index) => (
            <Link 
              key={place.id} 
              to={`/places/${place.id}`}
              className="group flex flex-col bg-white dark:bg-gray-900 rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-800"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                <img 
                  src={place.image} 
                  alt={place.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center space-x-1 border border-white/30">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-xs font-bold">{place.rating}</span>
                </div>
              </div>

              {/* Content Container */}
              <div className="flex-1 p-6 flex flex-col">
                <div className="mb-4">
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight mb-2 group-hover:text-blue-600 transition-colors">
                    {t(`places.list.${place.id}.name`, place.name)}
                  </h3>
                  <div className="flex items-center text-gray-500 dark:text-gray-400 space-x-1">
                    <MapPin size={14} />
                    <span className="text-sm font-medium">{t(`places.list.${place.id}.address`, place.address)}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-1 font-light">
                  {t(`places.list.${place.id}.desc`, place.desc)}
                </p>

                {/* Footer / Action */}
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-600 uppercase tracking-wider group-hover:mr-2 transition-all">
                    {t("places.explore", "Explore")}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-600/10 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-[-45deg]">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Places;