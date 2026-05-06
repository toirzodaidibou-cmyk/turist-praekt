import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Instagram, MessageCircle, SendHorizontal, User, Lightbulb, MessageSquare } from 'lucide-react';
import creatorImg from '../assets/идибой.png';

const About: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    idea: '',
    feedback: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent, type: 'idea' | 'feedback') => {
    e.preventDefault();
    const message = type === 'idea' ? formData.idea : formData.feedback;
    
    if (!message.trim()) return;

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('http://localhost:5000/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          name: formData.name || 'Anonymous',
          message
        })
      });

      if (response.ok) {
        setStatus({ type: 'success', message: t('about.form.success') });
        setFormData({ ...formData, [type]: '', name: '' });
      } else {
        setStatus({ type: 'error', message: t('about.form.error') });
      }
    } catch (error) {
      setStatus({ type: 'error', message: t('about.form.error') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-700">
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-24 relative z-10">
        
        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-32">
          {/* Creator Image Card */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/5]">
              <img 
                src={creatorImg} 
                alt="Idiboy Toirzoda" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <p className="text-white/60 text-xs font-black uppercase tracking-[0.3em] mb-2">{t('about.title')}</p>
                <h2 className="text-3xl font-black text-white tracking-tight">Idiboy Toirzoda</h2>
              </div>
            </div>
          </div>

          {/* Biography Text */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-blue-600/10 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] rounded-full border border-blue-600/20">
                {t('about.bio_label', 'Biography')}
              </span>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight">
                {t('about.bio_title')}
              </h1>
            </div>
            
            <div className="relative">
              <div className="absolute left-0 top-0 w-1 h-full bg-blue-600/20 rounded-full"></div>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-light pl-10 whitespace-pre-line">
                {t('about.bio_text')}
              </p>
            </div>
          </div>
        </div>

        {/* Feedback & Idea System */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {/* Idea Form */}
          <div className="bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-100 dark:border-white/10 p-10 rounded-[3rem] shadow-xl space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600">
                <Lightbulb size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">{t('about.form.idea_label')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs">Help me make this platform better</p>
              </div>
            </div>

            <form onSubmit={(e) => handleSubmit(e, 'idea')} className="space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-4 text-gray-400" size={18} />
                  <input 
                    type="text"
                    placeholder={t('about.form.name_placeholder')}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all text-sm text-gray-700 dark:text-gray-300"
                  />
                </div>
                <textarea 
                  placeholder={t('about.form.idea_placeholder')}
                  value={formData.idea}
                  onChange={(e) => setFormData({...formData, idea: e.target.value})}
                  rows={4}
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all text-sm text-gray-700 dark:text-gray-300 resize-none"
                />
              </div>
              <button 
                type="submit"
                disabled={loading || !formData.idea.trim()}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-amber-600/20 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <SendHorizontal size={18} />}
                {t('about.form.submit')}
              </button>
            </form>
          </div>

          {/* Feedback Form */}
          <div className="bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-100 dark:border-white/10 p-10 rounded-[3rem] shadow-xl space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">{t('about.form.feedback_label')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs">I value your honest opinion</p>
              </div>
            </div>

            <form onSubmit={(e) => handleSubmit(e, 'feedback')} className="space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-4 text-gray-400" size={18} />
                  <input 
                    type="text"
                    placeholder={t('about.form.name_placeholder')}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all text-sm text-gray-700 dark:text-gray-300"
                  />
                </div>
                <textarea 
                  placeholder={t('about.form.feedback_placeholder')}
                  value={formData.feedback}
                  onChange={(e) => setFormData({...formData, feedback: e.target.value})}
                  rows={4}
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all text-sm text-gray-700 dark:text-gray-300 resize-none"
                />
              </div>
              <button 
                type="submit"
                disabled={loading || !formData.feedback.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <SendHorizontal size={18} />}
                {t('about.form.submit')}
              </button>
            </form>
          </div>
        </div>

        {status && (
          <div className={`fixed bottom-10 right-10 p-6 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-4 duration-500 z-50 ${status.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
            <p className="font-bold flex items-center gap-3">
              {status.type === 'success' ? '✅' : '❌'}
              {status.message}
            </p>
          </div>
        )}

        {/* Social Links Section */}
        <div className="flex flex-col items-center space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-wider">Connect with Me</h3>
            <div className="w-12 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {/* Telegram */}
            <a 
              href="https://t.me/idiboytoirzoda" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 px-8 py-4 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-blue-600/30"
            >
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 group-hover:bg-white/20 rounded-full flex items-center justify-center text-blue-600 group-hover:text-white transition-colors">
                <Send size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Telegram</p>
                <p className="text-sm font-bold">@idiboytoirzoda</p>
              </div>
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/toirzodaho01___?igsh=ejY3aDd2emN4d3Fr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 px-8 py-4 rounded-full hover:bg-pink-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-pink-600/30"
            >
              <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 group-hover:bg-white/20 rounded-full flex items-center justify-center text-pink-600 group-hover:text-white transition-colors">
                <Instagram size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Instagram</p>
                <p className="text-sm font-bold">toirzodaho01___</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/992002681515" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 px-8 py-4 rounded-full hover:bg-green-600 hover:text-white transition-all duration-500 shadow-lg hover:shadow-green-600/30"
            >
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 group-hover:bg-white/20 rounded-full flex items-center justify-center text-green-600 group-hover:text-white transition-colors">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">WhatsApp</p>
                <p className="text-sm font-bold">+992 00 268 1515</p>
              </div>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;