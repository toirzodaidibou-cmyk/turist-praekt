import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Cloud, DollarSign, PhoneCall, Calendar, X, ChevronRight, Wind, Droplets } from 'lucide-react';

const TouristToolbox: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'weather' | 'currency' | 'emergency'>('weather');
  
  // Mock Data (In a real app, these would come from APIs)
  const weather = { temp: 24, condition: 'Sunny', wind: '12 km/h', humidity: '45%' };
  const rates = { USD: 10.92, EUR: 11.85, RUB: 0.12 };
  const [amount, setAmount] = useState<number>(100);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 transform hover:scale-110 active:scale-95 ${
          isOpen ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 rotate-90' : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {isOpen ? <X size={28} /> : <div className="flex flex-col items-center"><span className="text-[10px] font-black uppercase leading-none mb-1">Help</span><ChevronRight size={20} className="-rotate-90" /></div>}
      </button>

      {/* Toolbox Panel */}
      <div className={`absolute bottom-20 right-0 w-[350px] bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.2)] border border-gray-100 dark:border-white/10 overflow-hidden transition-all duration-500 transform ${
        isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-10 pointer-events-none'
      }`}>
        {/* Header */}
        <div className="p-6 bg-gradient-to-br from-gray-50 to-white dark:from-white/5 dark:to-transparent border-b border-gray-100 dark:border-white/10">
          <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Tourist Toolbox</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Essential utilities for your trip to Tajikistan</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 dark:border-white/10">
          <button 
            onClick={() => setActiveTab('weather')}
            className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${activeTab === 'weather' ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-600/10' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Cloud size={18} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Weather</span>
          </button>
          <button 
            onClick={() => setActiveTab('currency')}
            className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${activeTab === 'currency' ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-600/10' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <DollarSign size={18} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Currency</span>
          </button>
          <button 
            onClick={() => setActiveTab('emergency')}
            className={`flex-1 py-4 flex flex-col items-center space-y-1 transition-colors ${activeTab === 'emergency' ? 'text-blue-600 bg-blue-50/50 dark:bg-blue-600/10' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <PhoneCall size={18} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Safety</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {activeTab === 'weather' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Dushanbe</p>
                  <p className="text-4xl font-black text-gray-900 dark:text-white">{weather.temp}°C</p>
                </div>
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600">
                  <Cloud size={32} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center space-x-3">
                  <Wind size={16} className="text-blue-500" />
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-300">{weather.wind}</span>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center space-x-3">
                  <Droplets size={16} className="text-blue-500" />
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-300">{weather.humidity}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'currency' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Amount in Somoni (TJS)</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 p-4 rounded-2xl font-black text-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-blue-50/50 dark:bg-blue-600/5 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                  <span className="font-bold text-gray-600 dark:text-gray-300">USD</span>
                  <span className="font-black text-blue-600">{(amount / rates.USD).toFixed(2)} $</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-2xl">
                  <span className="font-bold text-gray-600 dark:text-gray-300">EUR</span>
                  <span className="font-black text-gray-900 dark:text-white">{(amount / rates.EUR).toFixed(2)} €</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {[
                { label: 'Tourist Police', phone: '112', desc: 'English & Russian support' },
                { label: 'Emergency Medical', phone: '103', desc: 'Ambulance services' },
                { label: 'Fire Department', phone: '101', desc: 'Fire and rescue' },
              ].map((item) => (
                <a 
                  key={item.label}
                  href={`tel:${item.phone}`}
                  className="group block p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-transparent hover:border-red-500/20 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-gray-900 dark:text-white">{item.label}</span>
                    <span className="text-red-500 font-black tracking-tighter">{item.phone}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest">{item.desc}</p>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-gray-50 dark:bg-white/5 text-center">
          <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">View All Tourist Info</button>
        </div>
      </div>
    </div>
  );
};

export default TouristToolbox;
