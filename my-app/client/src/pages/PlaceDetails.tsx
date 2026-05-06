import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Star, ArrowLeft, Share2, Heart, Calendar, Wind, Mountain, Snowflake, Users, Compass, CloudSun, Navigation, Bus, Clock, MessageCircle, Send } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

// Assets
import fann from "../assets/fann.png";

const PlaceDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [placeData, setPlaceData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [likes, setLikes] = useState<number>(0);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [comments, setComments] = useState<{name: string, text: string, createdAt: string}[]>([]);
  const [newCommentName, setNewCommentName] = useState("");
  const [newCommentText, setNewCommentText] = useState("");

  const isSafedDara = id === "safed_dara";

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Fetch Place Data, Likes, and Comments from Backend API
  useEffect(() => {
    const fetchPlaceData = async () => {
      setLoading(true);
      try {
        // Fetch place info
        const res = await fetch(`http://localhost:5000/api/places/slug/${id}`);
        if (res.ok) {
          const data = await res.json();
          setPlaceData(data);
          setLikes(data.likes || 0);
        } else {
          throw new Error("Backend not available, using mock data");
        }

        // Fetch comments
        const commentsRes = await fetch(`http://localhost:5000/api/places/${id}/comments`);
        if (commentsRes.ok) {
          const commentsData = await commentsRes.json();
          setComments(commentsData);
        }
      } catch (error) {
        console.log("Fallback to mock data:", error);

        // Rich local data for all places
        const PLACES_DATA: Record<string, any> = {
          safed_dara: {
            name: "Safed Dara Resort", address: "Takob, Tajikistan", rating: 4.9,
            desc: "Safed Dara is the premier ski and mountain resort in Tajikistan.",
            presentationText: "Escape to a world where the sky touches the earth. Safed Dara is not just a destination; it is an emotion. Breathe in the crisp, pure mountain air as you stand surrounded by majestic, snow-capped peaks. Whether you seek the adrenaline of pristine ski slopes, the quiet serenity of alpine landscapes, or unforgettable moments with your family, Safed Dara offers an experience that touches the soul.",
            distance: "~ 50 km (1.5 hours drive)", transport: "Asian Express buses or shared taxis from Varzob bazaar.", tip: "Start early morning to avoid traffic and enjoy the crisp mountain air.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101037.47!2d68.834!3d38.983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5eb546706eeb3%3A0xc6c76db3648eb11e!2sSafed-Dara!5e0!3m2!1sen!2s!4v1714488665099!5m2!1sen!2s",
            features: ["Skiing", "Snowboarding", "Cable Cars", "Mountain Views", "Luxury Resort"]
          },
          varzob: {
            name: "Varzob Valley", address: "Varzob District, Tajikistan", rating: 4.8,
            desc: "A lush green mountain valley just 20 km from Dushanbe, famous for resorts and crystal-clear rivers.",
            presentationText: "Just 20 kilometers north of the capital lies Varzob — a green, lush paradise that feels worlds away from the city. The Varzob River rushes through dramatic gorges flanked by alpine forests. Resorts line the valley, offering everything from simple chalets to luxurious getaways. In summer it is a cool escape from Dushanbe's heat; in winter a magical snowy retreat. This is Tajikistan's most beloved natural escape.",
            distance: "~ 20 km (30 mins drive)", transport: "Minibuses run every hour from Dushanbe's north bus station. Taxis are plentiful.",
            tip: "Visit on weekdays for a quieter experience. Weekends can be very busy with Dushanbe residents.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49815.44!2d68.812!3d38.900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5ede7a72bcaad%3A0x1e42ba8e1dd5e5a0!2sVarzob!5e0!3m2!1sen!2s!4v1714500000001!5m2!1sen!2s",
            features: ["River", "Resorts", "Hiking", "Fresh Air", "Picnic spots"]
          },
          iskanderkul: {
            name: "Lake Iskanderkul", address: "Fann Mountains, Tajikistan", rating: 4.8,
            desc: "A stunning turquoise alpine lake named after Alexander the Great, set in the breathtaking Fann Mountains.",
            presentationText: "Legend says Alexander the Great lost his beloved horse Bucephalus in these waters. Today, Lake Iskanderkul captivates all who see it. At 2,195 meters above sea level, its turquoise waters mirror the jagged peaks surrounding it. Hike to the nearby waterfall, camp under a sky full of stars, or simply sit in awe of one of Central Asia's most beautiful natural wonders. This is a place that stays with you forever.",
            distance: "~ 135 km (3.5 hours drive)", transport: "Shared taxis from Dushanbe's Sadbarg bus station. 4x4 recommended for mountain roads.",
            tip: "Hike 1.5 km to see the spectacular 'Fan Niagara' waterfall nearby. Stunning in spring and summer.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49747.88!2d68.337!3d39.071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b43abce94073fb%3A0xe962e21b87a932bb!2sIskanderkul!5e0!3m2!1sen!2s!4v1714500000002!5m2!1sen!2s",
            features: ["Alpine Lake", "Waterfall", "Camping", "Hiking", "Photography"]
          },
          pamir: {
            name: "Pamir Highway", address: "Gorno-Badakhshan, Tajikistan", rating: 5.0,
            desc: "The legendary 'Roof of the World' — one of the highest and most dramatic roads on the planet.",
            presentationText: "Welcome to the edge of the world. The Pamir Highway (M41) traverses some of the most extreme and beautiful landscapes on Earth. At elevations exceeding 4,600 meters, you drive through vast high-altitude deserts, past shimmering lakes, and beneath 7,000-meter peaks. The Pamiri people greet you with legendary hospitality. This is not just a road trip — it is a life-changing journey. Come prepared for raw nature, absolute silence, and the profound feeling of being truly alive.",
            distance: "Starts ~ 500 km from Dushanbe (Khorog)", transport: "4x4 Jeeps only. Hire a driver from Dushanbe or join an organized tour. No public transport.",
            tip: "Acclimatize in Khorog for 1-2 days before ascending to Murghab (3,600m) to prevent altitude sickness.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1618600.35!2d72.5!3d37.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38c0091c000f4ae1%3A0xa1cadfbc37b8e24c!2sPamir%20Highway!5e0!3m2!1sen!2s!4v1714500000003!5m2!1sen!2s",
            features: ["Road Trip", "High Altitude", "Adventure", "Ancient Culture", "Astronomy"]
          },
          hisor: {
            name: "Hisor Fortress", address: "Hisor Valley, Tajikistan", rating: 4.5,
            desc: "A 2,500-year-old ancient fortress — one of the most iconic historical monuments in Central Asia.",
            presentationText: "Step through the massive arched gateway of Hisor Fortress and feel 2,500 years of history surround you. This ancient citadel has witnessed the armies of Timur, the caravans of the Silk Road, and the rise of modern Tajikistan. Explore the old madrasas, caravanserais, and the excellent museum inside. The sweeping panoramic views of the Hisor Valley from the fortress walls at sunset are simply unforgettable. History is not just taught here — it is felt.",
            distance: "~ 30 km (45 mins drive)", transport: "Minibuses run frequently from Zarnisor bazaar in central Dushanbe. Very affordable.",
            tip: "Visit in late afternoon. The golden sunset light on the ancient stone walls is perfect for photography.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24876.54!2d68.539!3d38.534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5dc15b13b4355%3A0x28d5d9be4fc37e5!2sHissar%20Fort!5e0!3m2!1sen!2s!4v1714500000004!5m2!1sen!2s",
            features: ["Historical Site", "Ancient Fortress", "Museum", "Silk Road", "Architecture"]
          },
          nurek: {
            name: "Nurek Reservoir", address: "Nurek, Tajikistan", rating: 4.7,
            desc: "The 'Tajik Sea' — a spectacular reservoir created by one of the world's tallest dams.",
            presentationText: "Locals call it the 'Tajik Sea,' and once you see it, you understand why. The Nurek Reservoir stretches for kilometers beneath dramatic red-clay mountains, its water an impossibly vivid shade of blue. Stay in a floating dacha house rocking gently on the water, take a boat across at sunset, and watch the mountain reflections paint the surface gold. Whether you swim, fish, or simply relax on the water, Nurek is an unforgettable experience unlike anywhere else.",
            distance: "~ 70 km (1.5 hours drive)", transport: "Frequent shared taxis from Dushanbe's Korvon bazaar. Takes about 1.5 hours.",
            tip: "Book a floating dacha (houseboats) well in advance for summer weekends. They sell out fast!",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101732.12!2d69.314!3d38.384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38c1f02e65ff5a77%3A0x1f5a99ea47a5c20c!2sNurek%20Reservoir!5e0!3m2!1sen!2s!4v1714500000005!5m2!1sen!2s",
            features: ["Lake", "Floating Dachas", "Boating", "Swimming", "Fishing"]
          },
          dushanbe: {
            name: "Dushanbe", address: "Capital of Tajikistan", rating: 4.6,
            desc: "A vibrant green capital city with wide boulevards, the world's tallest flagpole, and rich culture.",
            presentationText: "Dushanbe, meaning 'Monday' in Tajik — named after the day its market was held — is a city of graceful contrasts. Wide tree-lined boulevards are flanked by Soviet-era grandeur and modern architectural ambition. The world's tallest flagpole pierces the sky. World-class museums hold priceless treasures. Bustling bazaars overflow with spices and silk. Dushanbe is the proud, living heart of Tajikistan — a city that surprises every visitor.",
            distance: "0 km (This is the capital city)", transport: "City buses, taxis, and rideshare apps (Yandex Go) are widely available throughout the city.",
            tip: "Visit the Rudaki Park in the evening and the Green Bazaar in the morning for an authentic local experience.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95938.88!2d68.721!3d38.559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5dc2c02b9d6e1%3A0x6a6d1de5a2ac5a63!2sDushanbe!5e0!3m2!1sen!2s!4v1714500000006!5m2!1sen!2s",
            features: ["Capital City", "Museums", "Bazaars", "Architecture", "Culture"]
          },
          khujand: {
            name: "Khujand", address: "Sughd Region, Tajikistan", rating: 4.5,
            desc: "Tajikistan's second-largest city and ancient Silk Road hub, with a 2,500-year history.",
            presentationText: "Founded by Alexander the Great as 'Alexandria Eschate' — the furthest Alexandria — Khujand has been a crossroads of civilizations for millennia. Today it is Tajikistan's northern cultural capital. The magnificent Khujand Fortress watches over the city. The legendary Panjshanbe Bazaar, one of the largest in Central Asia, bursts with color and energy. The Syr Darya river flows past parks where locals promenade on warm evenings. Khujand is a city with a soul.",
            distance: "~ 315 km from Dushanbe (or 1 hour by plane)", transport: "Daily flights from Dushanbe Airport. Or shared taxis over the Anzob tunnel (4-5 hours).",
            tip: "Try the local specialty 'qurutob' — a traditional Tajik dish best enjoyed at a local teahouse near the bazaar.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95374.22!2d69.621!3d40.279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b61bc1d388ee2f%3A0x5571e2c1b60bfcbf!2sKhujand!5e0!3m2!1sen!2s!4v1714500000007!5m2!1sen!2s",
            features: ["Silk Road City", "Fortress", "Bazaar", "River", "History"]
          },
          seven_lakes: {
            name: "Seven Lakes (Haft Kul)", address: "Shing Valley, Tajikistan", rating: 4.9,
            desc: "Seven magnificent glacial lakes of different colors cascading down a stunning mountain valley.",
            presentationText: "Imagine seven jewels placed by nature in a mountain valley — each a different shade of turquoise, emerald, and sapphire. The Seven Lakes (Haft Kul) of the Shing Valley are one of Tajikistan's most magical destinations. Each lake is unique, connected by rushing streams and framed by dramatic rocky cliffs. The hike between them passes through wild rose gardens and juniper forests. It is one of those rare places that feels like a dream even when you are standing in it.",
            distance: "~ 200 km (5 hours from Dushanbe)", transport: "Shared taxis to Panjakent, then local transport or 4x4 up the Shing Valley.",
            tip: "The 3rd and 4th lakes are the most beautiful. Start early to reach them without rushing. Bring good walking shoes.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49500.0!2d68.15!3d39.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b436a24ac85fbd%3A0x68d06e50ed0e9c53!2sSeven%20Lakes!5e0!3m2!1sen!2s!4v1714500000008!5m2!1sen!2s",
            features: ["Alpine Lakes", "Hiking", "Photography", "Nature", "Camping"]
          },
          sarazm: {
            name: "Sarazm (UNESCO)", address: "Near Panjakent, Tajikistan", rating: 4.7,
            desc: "A UNESCO World Heritage Site — one of the oldest human settlements in Central Asia, over 5,500 years old.",
            presentationText: "Long before the Silk Road existed, before empires rose and fell, people lived at Sarazm. Dating back over 5,500 years, this ancient settlement is one of the earliest urban centers ever discovered in Central Asia. Today it is a UNESCO World Heritage Site. The excavated ruins reveal workshops, dwellings, and temples of a sophisticated Bronze Age civilization that traded with Mesopotamia and the Indus Valley. Walking here is walking through the very origins of civilization.",
            distance: "~ 200 km (5 hours from Dushanbe, 15 km from Panjakent)", transport: "Travel to Panjakent, then take a local taxi 15 km to Sarazm. Easy day trip.",
            tip: "Combine with a visit to Panjakent's ancient ruins and the Rudaki Museum for a full historical day.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12348.0!2d67.566!3d39.504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b4220e6b7a2ec7%3A0x2a5e4e3e0f4f4f4f!2sSarazm!5e0!3m2!1sen!2s!4v1714500000009!5m2!1sen!2s",
            features: ["UNESCO Site", "Archaeology", "Bronze Age", "History", "Culture"]
          },
          karakul: {
            name: "Lake Karakul", address: "Murghab District, Tajikistan", rating: 4.8,
            desc: "A dramatic high-altitude crater lake at 3,914m — one of the most remote and surreal places on Earth.",
            presentationText: "Lake Karakul is not just a lake — it is a scar left by a meteorite that struck Earth millions of years ago. At 3,914 meters above sea level, it is one of the highest lakes in the world. Its dark, still waters reflect the surrounding desolate peaks in an almost otherworldly silence. The Karakul village on its shores is home to Kyrgyz nomads living as they have for centuries. Coming here feels like traveling to another planet.",
            distance: "~ 650 km from Dushanbe (along Pamir Highway)", transport: "Only accessible by 4x4 along the Pamir Highway M41. Best combined with a full Pamir tour.",
            tip: "Altitude sickness is real at this elevation. Acclimatize properly and carry medication. Best visited July-September.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d99000.0!2d73.55!3d39.013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38c72f5dfca62e3f%3A0x2ff9467823ddf30!2sKarakul%20Lake!5e0!3m2!1sen!2s!4v1714500000010!5m2!1sen!2s",
            features: ["Crater Lake", "High Altitude", "Pamir", "Remote", "Nomadic Culture"]
          },
        };

        const placeInfo = PLACES_DATA[id || ''];
        if (placeInfo) {
          setPlaceData(placeInfo);
          const storedLikes = localStorage.getItem(`${id}_likes`);
          setLikes(storedLikes ? parseInt(storedLikes, 10) : Math.floor(Math.random() * 200) + 50);
          const storedComments = localStorage.getItem(`${id}_comments`);
          if (storedComments) { try { setComments(JSON.parse(storedComments)); } catch (e) {} }
        } else {
          setPlaceData({
            name: id ? id.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : "Destination",
            address: "Tajikistan", rating: 4.5,
            desc: "Explore the beautiful landscapes and rich history of this amazing destination.",
            presentationText: "Discover this incredible destination in the heart of Tajikistan. A place where nature, history and culture come together to create an unforgettable travel experience.",
            distance: "Contact local tourist office for details.", transport: "Shared taxis available from Dushanbe.",
            tip: "Ask locals for the best hidden spots and authentic dining experiences.",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95938.88!2d68.721!3d38.559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5dc2c02b9d6e1%3A0x6a6d1de5a2ac5a63!2sTajikistan!5e0!3m2!1sen!2s!4v1714500000006!5m2!1sen!2s",
            features: ["Nature", "Culture", "History"]
          });
        }
      } finally {
        setLoading(false);
      }
      
      const storedHasLiked = localStorage.getItem(`${id}_has_liked`);
      if (storedHasLiked) setHasLiked(storedHasLiked === 'true');
    };

    fetchPlaceData();
  }, [id, isSafedDara, t]);

  const handleLike = async () => {
    const newHasLiked = !hasLiked;
    const action = newHasLiked ? 'like' : 'unlike';
    
    // Optimistic UI update
    setHasLiked(newHasLiked);
    setLikes(prev => newHasLiked ? prev + 1 : prev - 1);
    localStorage.setItem(`${id}_has_liked`, newHasLiked.toString());

    try {
      const res = await fetch(`http://localhost:5000/api/places/${placeData?._id || id}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      });
      if (res.ok) {
        const data = await res.json();
        setLikes(data.likes);
      } else {
        throw new Error();
      }
    } catch (e) {
      // Fallback for no backend
      localStorage.setItem(`${id}_likes`, newHasLiked ? (likes + 1).toString() : (likes - 1).toString());
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;
    
    const newComment = { 
      name: newCommentName, 
      text: newCommentText, 
      createdAt: new Date().toISOString()
    };
    
    try {
      const res = await fetch(`http://localhost:5000/api/places/${placeData?._id || id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCommentName, text: newCommentText })
      });
      
      if (res.ok) {
        const savedComment = await res.json();
        setComments([savedComment, ...comments]);
      } else {
        throw new Error();
      }
    } catch (e) {
      // Fallback for no backend
      const updatedComments = [{ ...newComment, createdAt: "Just now" }, ...comments] as any;
      setComments(updatedComments);
      localStorage.setItem(`${id}_comments`, JSON.stringify(updatedComments));
    }

    setNewCommentName("");
    setNewCommentText("");
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 text-gray-900 dark:text-white font-bold text-2xl">Loading...</div>;
  }


  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-500 pb-20">
      
      {/* Top Navigation - relative so it's above everything normally */}
      <div className="container mx-auto px-4 md:px-8 pt-8 pb-4 flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 rounded-full text-gray-900 dark:text-white font-bold transition-all"
        >
          <ArrowLeft size={18} />
          <span>{t("common.back", "Back")}</span>
        </button>
        
        <div className="flex space-x-3">
          <button className="p-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 rounded-full text-gray-900 dark:text-white transition-all">
            <Share2 size={18} />
          </button>
          <button className="p-3 bg-gray-100 hover:bg-red-50 dark:bg-gray-900 dark:hover:bg-red-900/30 rounded-full text-gray-900 dark:text-white hover:text-red-500 transition-all group">
            <Heart size={18} className="group-hover:fill-red-500" />
          </button>
        </div>
      </div>

      {/* Hero Slider/Image Section */}
      <div className="container mx-auto px-4 md:px-8 mb-10">
        <div className="relative w-full h-[400px] md:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-900">
          {placeData?.images && placeData.images.length > 0 ? (
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              effect="fade"
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: false }}
              loop={placeData.images.length > 1}
              className="w-full h-full custom-swiper-pagination"
            >
              {placeData.images.map((img: string, idx: number) => {
                const imgSrc = img.startsWith('http') 
                  ? img 
                  : img.startsWith('/uploads') 
                    ? `http://localhost:5000${img}` 
                    : img;
                return (
                  <SwiperSlide key={idx} className="w-full h-full">
                    <img 
                      src={imgSrc} 
                      alt={`${placeData.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-800">
              <Mountain size={64} className="text-gray-400" />
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 md:px-8 mt-6">
        {/* Title and Rating below slider */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-bold">
              <Star size={16} className="fill-current" />
              <span>{placeData.rating} Rating</span>
            </div>
            <div className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-900 rounded-full text-gray-600 dark:text-gray-400 text-sm font-medium">
              <MapPin size={16} />
              <span>{placeData.address}</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter">
            {t(`places.list.${id}.name`, placeData.name)}
          </h1>
        </div>

        {/* Full-Width Presentation Section */}
        {(placeData?.presentationText || isSafedDara) && (
          <div className="mb-16 animate-fade-in-up">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-8 uppercase tracking-widest flex items-center">
              <span className="w-10 h-1.5 bg-blue-600 rounded-full mr-6"></span>
              {t("places.about", "About Destination")}
            </h2>
            <div className="space-y-12">
              <p className="text-gray-600 dark:text-gray-400 text-xl md:text-2xl leading-relaxed font-light max-w-5xl">
                {placeData?.presentationText || t("places.safed_dara.presentation", "Escape to a world where the sky touches the earth. Safed Dara is not just a destination; it is an emotion.")}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: Wind, title: "Fresh Mountain Air", desc: "Breathe in absolute purity and rejuvenate your body and soul.", delay: "100ms" },
                  { icon: Mountain, title: "Stunning Landscapes", desc: "Panoramic views of majestic peaks that will leave you breathless.", delay: "200ms" },
                  { icon: Snowflake, title: "Ski Resort Experience", desc: "Premium slopes and modern lifts for winter sports enthusiasts.", delay: "300ms" },
                  { icon: Users, title: "Family Getaway", desc: "Perfect infrastructure and safe activities for unforgettable family time.", delay: "400ms" },
                  { icon: Compass, title: "Adventure & Hiking", desc: "Endless trails and thrilling adventures during the summer months.", delay: "500ms" },
                  { icon: CloudSun, title: "Relax & Nature", desc: "Find true peace and harmony away from the city's hustle.", delay: "600ms" },
                ].map((card, idx) => (
                  <div 
                    key={idx} 
                    className="group bg-white dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_rgb(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                    style={{ animationDelay: card.delay }}
                  >
                    <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                      <card.icon size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3">
                      {t(`places.safed_dara.cards.${idx}.title`, card.title)}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed font-light">
                      {t(`places.safed_dara.cards.${idx}.desc`, card.desc)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Bottom Section */}
        {(placeData?.presentationText || isSafedDara) ? (
          <div className="space-y-12 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            
            {/* Location & Map Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Info Block */}
              <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex flex-col justify-center">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 flex items-center">
                  <MapPin className="text-blue-600 mr-3" size={28} />
                  {t("places.safed_dara.info_title", "Location & Travel Info")}
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <Navigation size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">{t("places.safed_dara.distance", "Distance from Dushanbe")}</h4>
                      <p className="text-gray-500 dark:text-gray-400">{placeData?.distance || "~ 50 km (1.5 hours drive)"}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <Bus size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">{t("places.safed_dara.transport", "Transport")}</h4>
                      <p className="text-gray-500 dark:text-gray-400">{placeData?.transport || "Asian Express buses, shared taxis from Varzob bazaar, or private transfers."}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">{t("places.safed_dara.tip", "Tourist Tip")}</h4>
                      <p className="text-gray-500 dark:text-gray-400">{placeData?.tip || "Start your journey early in the morning to avoid traffic and enjoy the crisp morning air at the resort."}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Block */}
              <div className="bg-gray-100 dark:bg-gray-800 rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] h-[400px] lg:h-auto min-h-[400px] relative group">
                <iframe 
                  src={placeData?.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101037.47214741362!2d68.83402778732899!3d38.98322695508687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5eb546706eeb3%3A0xc6c76db3648eb11e!2sSafed-Dara!5e0!3m2!1sen!2s!4v1714488665099!5m2!1sen!2s"} 
                  className="absolute inset-0 w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-700" 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg pointer-events-none">
                  <span className="font-bold text-sm text-gray-900 dark:text-white flex items-center">
                    <MapPin size={14} className="text-blue-600 mr-2" />
                    {placeData?.name || "Safed Dara Resort"}
                  </span>
                </div>
              </div>
            </div>

            {/* Videos Section */}
            {placeData?.videos && placeData.videos.length > 0 && (
              <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-8 uppercase tracking-widest flex items-center">
                  <span className="w-10 h-1.5 bg-blue-600 rounded-full mr-6"></span>
                  {t("places.videos", "Video Gallery")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {placeData.videos.map((vid: string, idx: number) => {
                    const src = vid.startsWith('http') ? vid : `http://localhost:5000${vid}`;
                    return (
                      <div key={idx} className="bg-black rounded-[2rem] overflow-hidden shadow-2xl group relative aspect-video">
                        <video 
                          src={src} 
                          controls 
                          className="w-full h-full object-cover"
                          poster={placeData.coverImage ? (placeData.coverImage.startsWith('http') ? placeData.coverImage : `http://localhost:5000${placeData.coverImage}`) : undefined}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Interactions: Likes & Comments */}
            <div className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)]">
              
              {/* Like Section */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-8 mb-8 gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-2">{t("places.safed_dara.love_title", "Did you love Safed Dara?")}</h3>
                  <p className="text-gray-500 dark:text-gray-400">{t("places.safed_dara.love_desc", "Show your appreciation and let others know!")}</p>
                </div>
                <button 
                  onClick={handleLike}
                  className={`group flex items-center space-x-3 px-8 py-4 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md ${hasLiked ? 'bg-red-50 dark:bg-red-900/20 text-red-600' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500'}`}
                >
                  <Heart size={32} className={`transition-transform duration-300 ${hasLiked ? 'fill-red-600 scale-110' : 'group-hover:scale-110'}`} />
                  <span className="font-bold text-xl">{likes}</span>
                </button>
              </div>

              {/* Comments Section */}
              <div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-8 flex items-center">
                  <MessageCircle className="text-blue-600 mr-3" size={28} />
                  {t("places.safed_dara.comments_title", "Tourist Experiences")}
                </h3>

                {/* Add Comment */}
                <form onSubmit={handleAddComment} className="mb-10 bg-gray-50 dark:bg-gray-800/50 p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-gray-800 transition-all focus-within:shadow-md focus-within:border-blue-200 dark:focus-within:border-blue-900/50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <input 
                      type="text" 
                      placeholder={t("common.your_name", "Your Name")} 
                      value={newCommentName}
                      onChange={(e) => setNewCommentName(e.target.value)}
                      required
                      className="md:col-span-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    />
                    <input 
                      type="text" 
                      placeholder={t("common.share_experience", "Share your experience...")} 
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      required
                      className="md:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button type="submit" className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all hover:shadow-[0_8px_20px_rgba(37,99,235,0.3)] hover:-translate-y-1">
                      <span>{t("common.post_comment", "Post Comment")}</span>
                      <Send size={18} />
                    </button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.length === 0 ? (
                    <p className="text-gray-500 text-center py-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">No experiences shared yet. Be the first!</p>
                  ) : (
                    comments.map((comment, idx) => (
                      <div key={idx} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow animate-fade-in-up" style={{ animationDelay: `${(idx % 5) * 100}ms` }}>
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-bold text-gray-900 dark:text-white text-lg flex items-center">
                            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mr-3 text-sm">
                              {comment.name.charAt(0).toUpperCase()}
                            </div>
                            {comment.name}
                          </h4>
                          <span className="text-xs font-medium text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">{new Date(comment.createdAt || Date.now()).toLocaleDateString()}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed pl-11">{comment.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column (Details) */}
            <div className="lg:col-span-2 space-y-10 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div>
                <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-widest flex items-center">
                  <span className="w-8 h-1 bg-blue-600 rounded-full mr-4"></span>
                  {t("places.about", "About Destination")}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed font-light">
                  {t(`places.list.${id}.desc_full`, placeData.desc)}
                </p>
              </div>

              {/* Features/Highlights */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Highlights</h3>
                <div className="flex flex-wrap gap-3">
                  {placeData.features.map((feature, idx) => (
                    <span key={idx} className="px-4 py-2 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium border border-gray-200 dark:border-gray-800">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (Sidebar) */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6">Plan Your Visit</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                      <Calendar size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Best Time</p>
                      <p className="font-medium text-gray-900 dark:text-gray-200">May to September</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/30 hover:-translate-y-1">
                  Book Tour
                </button>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaceDetails;
