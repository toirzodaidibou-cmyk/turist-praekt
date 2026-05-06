import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FALLBACK_PLACES } from '../pages/Places';
import { Navigation, MapPin, Compass, AlertCircle } from 'lucide-react';

declare global {
  interface Window {
    ymaps: any;
  }
}

const PLACE_COORDINATES: Record<string, [number, number]> = {
  safed_dara: [38.86, 68.89],
  varzob: [38.80, 68.82],
  iskanderkul: [39.07, 68.33],
  pamir: [37.49, 71.55],
  hisor: [38.51, 68.55],
  nurek: [38.38, 69.31],
  dushanbe: [38.56, 68.78],
  khujand: [40.28, 69.62],
  seven_lakes: [39.20, 68.15],
  sarazm: [39.50, 67.56],
  karakul: [39.01, 73.55],
  wakhan: [37.01, 72.65],
  panjakent: [39.49, 67.61],
};

const InteractiveMap: React.FC = () => {
  const { t } = useTranslation();
  const mapRef = useRef<HTMLDivElement>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [gpsDenied, setGpsDenied] = useState(false);
  const [activeZone, setActiveZone] = useState<'Green' | 'Yellow' | 'Red'>('Green');
  const [mapInstance, setMapInstance] = useState<any>(null);

  useEffect(() => {
    if (window.ymaps) {
      window.ymaps.ready(initMap);
    }
  }, []);

  const initMap = () => {
    if (!mapRef.current || !window.ymaps) return;

    const map = new window.ymaps.Map(mapRef.current, {
      center: [38.56, 68.78], // Center Dushanbe
      zoom: 10,
      controls: ['zoomControl', 'fullscreenControl'],
    }, {
      // Dark Mode Filter for Yandex Maps (Custom trick)
      yandexMapDisablePoiInteractivity: true,
      suppressMapOpenBlock: true
    });

    // Request GPS
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setUserLocation(coords);
          map.setCenter(coords, 12);
          
          // Add User Marker
          const userPlacemark = new window.ymaps.Placemark(coords, {
            hintContent: t('common.you_are_here', 'You are here')
          }, {
            preset: 'islands#blueCircleDotIconWithCaption',
            iconColor: '#3b82f6'
          });
          map.geoObjects.add(userPlacemark);
          
          checkZone(coords, map);
        },
        () => {
          setGpsDenied(true);
        }
      );
    }

    // Add Destination Markers
    FALLBACK_PLACES.forEach(place => {
      const coords = PLACE_COORDINATES[place.id];
      if (coords) {
        const localizedName = t(`places.list.${place.id}.name`, place.name);
        const localizedDesc = t(`places.list.${place.id}.desc`, place.desc);
        
        const placemark = new window.ymaps.Placemark(coords, {
          balloonContentHeader: `<div style="font-weight:900; color:#1e293b;">${localizedName}</div>`,
          balloonContentBody: `
            <div style="font-size:12px; color:#64748b; margin-top:5px;">
              <p>${localizedDesc}</p>
              <button id="route-${place.id}" style="width:100%; margin-top:10px; padding:10px; background:#4f46e5; color:white; border:none; border-radius:12px; font-weight:900; text-transform:uppercase; font-size:10px; letter-spacing:0.1em; cursor:pointer; box-shadow:0 4px 12px rgba(79,70,229,0.3);">
                ${t('places.get_directions', 'Get Directions')}
              </button>
            </div>
          `,
          hintContent: localizedName
        }, {
          preset: 'islands#violetDotIcon',
          iconColor: '#4f46e5'
        });

        placemark.events.add('balloonopen', () => {
          setTimeout(() => {
            const btn = document.getElementById(`route-${place.id}`);
            if (btn) {
              btn.onclick = () => getDirections(coords);
            }
          }, 100);
        });

        map.geoObjects.add(placemark);
      }
    });

    // Geofencing Zones
    const dushanbeZone = new window.ymaps.Polygon([
      [
        [38.65, 68.65], [38.65, 68.90], [38.45, 68.90], [38.45, 68.65]
      ]
    ], {}, {
      fillColor: '#22c55e22',
      strokeColor: '#22c55e',
      strokeWidth: 2,
      visible: true
    });
    map.geoObjects.add(dushanbeZone);

    setMapInstance(map);
  };

  const checkZone = (coords: [number, number], map: any) => {
    // Simple radial zone check for demo
    const dushanbeCenter: [number, number] = [38.56, 68.78];
    const distance = Math.sqrt(Math.pow(coords[0] - dushanbeCenter[0], 2) + Math.pow(coords[1] - dushanbeCenter[1], 2));
    
    if (distance < 0.1) setActiveZone('Green');
    else if (distance < 0.25) setActiveZone('Yellow');
    else setActiveZone('Red');
  };

  const getDirections = (targetCoords: [number, number]) => {
    if (!mapInstance || !userLocation) {
      alert("Please enable GPS to get directions!");
      return;
    }

    // Clear previous routes
    mapInstance.geoObjects.each((obj: any) => {
      if (obj.options.get('preset') === 'islands#blueRouteIcon' || obj.constructor.name === 'ymaps.multiRouter.MultiRoute') {
        mapInstance.geoObjects.remove(obj);
      }
    });

    const multiRoute = new window.ymaps.multiRouter.MultiRoute({
      referencePoints: [userLocation, targetCoords],
      params: { routingMode: 'auto' }
    }, {
      boundsAutoApply: true,
      routeActiveStrokeColor: "#2563eb",
      routeActiveStrokeWidth: 6
    });

    mapInstance.geoObjects.add(multiRoute);
  };

  return (
    <div className="relative w-full h-full">
      {/* GPS Warning Notification */}
      {gpsDenied && (
        <div className="absolute top-6 left-6 right-6 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-2xl border border-blue-100 dark:border-white/10 p-5 rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex items-center justify-between animate-in slide-in-from-top duration-700">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-600">
              <Compass className="animate-spin-slow" size={20} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-600 mb-0.5">Location Service</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
                Hey bro, turn on your GPS so we can find the nearest rides for you!
              </p>
            </div>
          </div>
          <button onClick={() => setGpsDenied(false)} className="px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-black uppercase tracking-widest rounded-full hover:opacity-90 transition-all">
            Dismiss
          </button>
        </div>
      )}

      {/* Zone Indicator */}
      <div className="absolute bottom-6 left-6 z-40 bg-white/90 dark:bg-black/80 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl border border-white/20 flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full animate-pulse ${
          activeZone === 'Green' ? 'bg-green-500' : 
          activeZone === 'Yellow' ? 'bg-yellow-500' : 'bg-red-500'
        }`}></div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Zone</p>
          <p className="text-sm font-bold text-gray-800 dark:text-white uppercase tracking-tight">{activeZone} Zone</p>
        </div>
      </div>

      <div ref={mapRef} className="w-full h-full grayscale dark:invert-[0.9] dark:hue-rotate-180 brightness-95 contrast-100 transition-all duration-1000" />
      
      {/* Dark Overlay for minimal style */}
      <div className="absolute inset-0 pointer-events-none border-[16px] border-white dark:border-gray-950 rounded-[3rem] z-30 opacity-50"></div>
    </div>
  );
};

export default InteractiveMap;
