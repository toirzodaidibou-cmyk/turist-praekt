import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface HomeContentItem {
  _id?: string;
  sectionKey: string;
  title: string;
  subtitle?: string;
  description?: string;
  images: string[];
  videos: string[];
  items: Array<{
    title?: string;
    description?: string;
    image?: string;
    icon?: string;
    link?: string;
  }>;
}

const IMAGE_BASE = 'http://localhost:5000';

const HomeManagement: React.FC = () => {
  const { t } = useTranslation();
  const [sections, setSections] = useState<HomeContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Form states for the active section
  const [formData, setFormData] = useState<Partial<HomeContentItem>>({});
  const [submitting, setSubmitting] = useState(false);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [newVideos, setNewVideos] = useState<File[]>([]);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/home-content', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSections(data);
      }
    } catch (err) {
      setError(t('homeManagement.loadError'));
    } finally {
      setLoading(false);
    }
  };

  const getDefaultData = (key: string): HomeContentItem => {
    switch(key) {
      case 'hero':
        return {
          sectionKey: key,
          title: t('hero.title'),
          subtitle: t('hero.subtitle'),
          description: '',
          images: [],
          videos: [],
          items: [1,2,3,4,5].map(i => ({ title: t(`hero.slide${i}.title`), description: t(`hero.slide${i}.subtitle`) }))
        };
      case 'history':
        return {
          sectionKey: key,
          title: t('history.title'),
          subtitle: t('history.subtitle'),
          description: t('history.description'),
          images: [],
          videos: [],
          items: [1,2,3].map(i => ({ title: t(`history.period${i}_title`), description: t(`history.period${i}_desc`) }))
        };
      case 'beauty':
        return {
          sectionKey: key,
          title: t('beauty.title'),
          subtitle: t('beauty.subtitle'),
          description: '',
          images: [],
          videos: [],
          items: ['mountains', 'rivers', 'lakes', 'history'].map(id => ({ title: t(`beauty.${id}.title`), description: t(`beauty.${id}.text`), icon: id === 'mountains' ? '🏔️' : id === 'rivers' ? '💧' : id === 'lakes' ? '🌊' : '🏛️' }))
        };
      case 'videoShowcase':
        return {
          sectionKey: key,
          title: t('videos.title'),
          subtitle: t('videos.subtitle'),
          description: t('videos.subtitle_desc'),
          images: [],
          videos: [],
          items: [1,2,3,4,5,6,7,8].map(i => ({ title: t(`videos.v${i}.title`), description: t(`videos.v${i}.text`) }))
        };
      case 'safedDara':
        return {
          sectionKey: key,
          title: t('safeddara.title'),
          subtitle: t('safeddara.subtitle'),
          description: t('safeddara.description'),
          images: [],
          videos: [],
          items: []
        };
      case 'landmarks':
        return {
          sectionKey: key,
          title: t('landmarks.title'),
          subtitle: t('landmarks.subtitle'),
          description: '',
          images: [],
          videos: [],
          items: ['museum', 'independence'].map(id => ({ title: t(`landmarks.${id}.title`), description: t(`landmarks.${id}.text`) }))
        };
      case 'flag':
        return {
          sectionKey: key,
          title: t('symbols.title'),
          subtitle: t('symbols.subtitle'),
          description: '',
          images: [],
          videos: [],
          items: ['emblem', 'flag'].map(id => ({ title: t(`symbols.${id}.title`), description: t(`symbols.${id}.text`) }))
        };
      case 'heroes':
        return {
          sectionKey: key,
          title: t('heroes.title'),
          subtitle: t('heroes.subtitle'),
          description: '',
          images: [],
          videos: [],
          items: ['somoni', 'rudaki', 'ferdowsi', 'ghafurov', 'ayni', 'tursunzoda'].map(id => ({ title: t(`heroes.${id}.name`), description: t(`heroes.${id}.role`) }))
        };
      case 'map':
        return {
          sectionKey: key,
          title: t('map.title'),
          subtitle: t('map.subtitle'),
          description: t('map.desc'),
          images: [],
          videos: [],
          items: []
        };
      default:
        return { sectionKey: key, title: key.toUpperCase(), images: [], videos: [], items: [] };
    }
  };

  const startEditing = (key: string) => {
    const existing = sections.find(s => s.sectionKey === key);
    setActiveSection(key);
    
    if (existing) {
      // Merge existing with defaults for missing fields
      const defaults = getDefaultData(key);
      setFormData({
        ...defaults,
        ...existing,
        // Deep merge items if needed, but usually we take existing items as a whole
        items: existing.items && existing.items.length > 0 ? existing.items : defaults.items
      });
    } else {
      setFormData(getDefaultData(key));
    }
    
    setNewImages([]);
    setNewVideos([]);
  };

  const handleAddItem = () => {
    const items = [...(formData.items || []), { title: '', description: '', image: '', icon: '', link: '' }];
    setFormData({ ...formData, items });
  };

  const handleUpdateItem = (index: number, field: string, value: string) => {
    const items = [...(formData.items || [])];
    items[index] = { ...items[index], [field]: value };
    setFormData({ ...formData, items });
  };

  const handleRemoveItem = (index: number) => {
    const items = (formData.items || []).filter((_, i) => i !== index);
    setFormData({ ...formData, items });
  };

  const handleRemoveExistingMedia = (type: 'images' | 'videos', url: string) => {
    const list = [...(formData[type] || [])].filter(item => item !== url);
    setFormData({ ...formData, [type]: list });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      
      // Basic text fields
      fd.append('sectionKey', formData.sectionKey || '');
      fd.append('title', formData.title || '');
      fd.append('subtitle', formData.subtitle || '');
      fd.append('description', formData.description || '');
      
      // Existing media (sent as JSON string of URLs)
      fd.append('images', JSON.stringify(formData.images || []));
      fd.append('videos', JSON.stringify(formData.videos || []));
      
      // Items (sent as JSON string)
      fd.append('items', JSON.stringify(formData.items || []));

      // New files
      newImages.forEach(file => fd.append('newImages', file));
      newVideos.forEach(file => fd.append('newVideos', file));

      const res = await fetch('http://localhost:5000/api/home-content', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` },
        body: fd
      });

      if (res.ok) {
        await fetchContent();
        setActiveSection(null);
        alert(t('homeManagement.saveSuccess'));
      } else {
        const errData = await res.json();
        alert(`${t('homeManagement.saveError')}: ${errData.message}`);
      }
    } catch (err) {
      setError(t('homeManagement.loadError'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64 text-indigo-600 font-bold">{t('common.loading')}</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">{t('homeManagement.title')}</h1>
        <p className="text-slate-500 mt-1">{t('homeManagement.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sections List */}
        <div className="lg:col-span-1 space-y-3">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{t('homeManagement.sections')}</h2>
          {['hero', 'history', 'beauty', 'videoShowcase', 'safedDara', 'landmarks', 'flag', 'heroes', 'map'].map((key) => {
            const section = sections.find(s => s.sectionKey === key);
            return (
              <button
                key={key}
                onClick={() => startEditing(key)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group
                  ${activeSection === key 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                    : 'bg-white border-slate-100 text-slate-700 hover:border-indigo-300'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${section ? 'bg-green-500' : 'bg-slate-300 animate-pulse'}`}></div>
                  <div>
                    <p className="font-bold capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${activeSection === key ? 'text-indigo-100' : 'text-slate-400'}`}>
                      {section ? t('homeManagement.customized') : t('homeManagement.default')}
                    </p>
                  </div>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">✏️</span>
              </button>
            );
          })}
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          {activeSection ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <h3 className="font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm">🛠️</span>
                  {t('homeManagement.editing')}: {activeSection}
                </h3>
                <button 
                  onClick={() => setActiveSection(null)}
                  className="text-slate-400 hover:text-slate-600 text-xl"
                >✕</button>
              </div>

              <form onSubmit={handleSave} className="p-8 space-y-10">
                {/* Text Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest">{t('homeManagement.sectionTitle')}</label>
                    <input 
                      type="text" 
                      value={formData.title || ''}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder={t('homeManagement.mainHeading')}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-black text-slate-800 text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest">{t('homeManagement.subtitleTagline')}</label>
                    <input 
                      type="text" 
                      value={formData.subtitle || ''}
                      onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
                      placeholder={t('homeManagement.smallText')}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all text-slate-600 font-medium"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest">{t('homeManagement.description')}</label>
                    <textarea 
                      rows={3}
                      value={formData.description || ''}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder={t('homeManagement.briefOverview')}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all text-slate-600 resize-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* Media Management */}
                <div className="space-y-6 pt-6 border-t border-slate-50">
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">{t('homeManagement.galleryMedia')}</h4>
                  
                  {/* Images */}
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">{t('homeManagement.imagesHint')}</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {formData.images?.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group">
                          <img src={`${IMAGE_BASE}${img}`} alt="Preview" className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => handleRemoveExistingMedia('images', img)}
                            className="absolute inset-0 bg-red-600/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-bold transition-opacity"
                          >{t('homeManagement.remove')}</button>
                        </div>
                      ))}
                      <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors group">
                        <span className="text-2xl group-hover:scale-110 transition-transform">🖼️</span>
                        <span className="text-[10px] font-bold text-slate-400 mt-2">{t('homeManagement.addImage')}</span>
                        <input 
                          type="file" 
                          multiple 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => e.target.files && setNewImages([...newImages, ...Array.from(e.target.files)])}
                        />
                      </label>
                    </div>
                    {newImages.length > 0 && (
                      <div className="flex gap-2 flex-wrap">
                        {newImages.map((f, i) => (
                          <div key={i} className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full flex items-center gap-2">
                            {f.name}
                            <button type="button" onClick={() => setNewImages(newImages.filter((_, idx) => idx !== i))}>✕</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Videos */}
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">{t('homeManagement.videos')}</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {formData.videos?.map((vid, idx) => (
                        <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group bg-slate-100">
                          <video src={`${IMAGE_BASE}${vid}`} className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => handleRemoveExistingMedia('videos', vid)}
                            className="absolute inset-0 bg-red-600/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-bold transition-opacity"
                          >{t('homeManagement.remove')}</button>
                        </div>
                      ))}
                      <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors group">
                        <span className="text-2xl group-hover:scale-110 transition-transform">🎥</span>
                        <span className="text-[10px] font-bold text-slate-400 mt-2">{t('homeManagement.addVideo')}</span>
                        <input 
                          type="file" 
                          multiple 
                          accept="video/*" 
                          className="hidden" 
                          onChange={(e) => e.target.files && setNewVideos([...newVideos, ...Array.from(e.target.files)])}
                        />
                      </label>
                    </div>
                    {newVideos.length > 0 && (
                      <div className="flex gap-2 flex-wrap">
                        {newVideos.map((f, i) => (
                          <div key={i} className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full flex items-center gap-2">
                            {f.name}
                            <button type="button" onClick={() => setNewVideos(newVideos.filter((_, idx) => idx !== i))}>✕</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Items List (Cards/Features) */}
                <div className="space-y-6 pt-6 border-t border-slate-50">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">{t('homeManagement.sectionItems')}</h4>
                    <button 
                      type="button"
                      onClick={handleAddItem}
                      className="text-xs bg-indigo-600 text-white font-black px-4 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-md"
                    >+ {t('homeManagement.addItem')}</button>
                  </div>

                  <div className="space-y-4">
                    {formData.items?.map((item, idx) => (
                      <div key={idx} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 relative group/item">
                        <button 
                          type="button"
                          onClick={() => handleRemoveItem(idx)}
                          className="absolute top-4 right-4 w-8 h-8 bg-white border border-red-100 text-red-500 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-50"
                        >✕</button>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{t('homeManagement.itemTitle')}</label>
                            <input 
                              type="text" 
                              value={item.title || ''}
                              onChange={(e) => handleUpdateItem(idx, 'title', e.target.value)}
                              className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{t('homeManagement.iconHint')}</label>
                            <input 
                              type="text" 
                              value={item.icon || ''}
                              onChange={(e) => handleUpdateItem(idx, 'icon', e.target.value)}
                              className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{t('homeManagement.description')}</label>
                            <textarea 
                              rows={2}
                              value={item.description || ''}
                              onChange={(e) => handleUpdateItem(idx, 'description', e.target.value)}
                              className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{t('homeManagement.itemImage')}</label>
                            <div className="flex items-center gap-4">
                              {item.image && (
                                <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-100 flex-shrink-0">
                                  <img src={item.image.startsWith('data:') || item.image.startsWith('http') ? item.image : `${IMAGE_BASE}${item.image}`} className="w-full h-full object-cover" />
                                </div>
                              )}
                              <label className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 cursor-pointer hover:bg-slate-100 transition-colors text-center">
                                {item.image ? t('homeManagement.replaceImage') : t('homeManagement.addImage')}
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  className="hidden" 
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const reader = new FileReader();
                                      reader.onloadend = () => {
                                        handleUpdateItem(idx, 'image', reader.result as string);
                                      };
                                      reader.readAsDataURL(file);
                                    }
                                  }}
                                />
                              </label>
                              {item.image && (
                                <button 
                                  type="button"
                                  onClick={() => handleUpdateItem(idx, 'image', '')}
                                  className="px-4 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors"
                                >{t('homeManagement.remove')}</button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    {(!formData.items || formData.items.length === 0) && (
                      <p className="text-center py-10 text-slate-400 text-xs italic font-medium">{t('homeManagement.noItems')}</p>
                    )}
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-10 border-t border-slate-50 flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveSection(null)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-black py-5 rounded-[2rem] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{t('homeManagement.cancel')}</span>
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-[2] bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-indigo-200 transition-all disabled:opacity-50 flex items-center justify-center gap-3 group"
                  >
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>{t('homeManagement.publishing')}</span>
                      </>
                    ) : (
                      <>
                        <span>{t('homeManagement.publish')}</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-[3rem]">
              <div className="text-6xl mb-6">🖱️</div>
              <h3 className="text-xl font-bold text-slate-800">{t('homeManagement.selectSection')}</h3>
              <p className="text-slate-500 mt-2 max-w-xs mx-auto">{t('homeManagement.selectHint')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeManagement;
