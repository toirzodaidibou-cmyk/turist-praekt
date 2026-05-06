import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Trash2, Filter, MessageCircle, Lightbulb, User } from 'lucide-react'; 

interface Message {
  _id: string;
  type: 'idea' | 'feedback';
  name: string;
  message: string;
  createdAt: string;
}

const Messages: React.FC = () => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'idea' | 'feedback'>('all');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/messages', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      });
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error('Failed to fetch messages', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      });
      if (response.ok) {
        setMessages(messages.filter(m => m._id !== id));
      }
    } catch (error) {
      console.error('Failed to delete message', error);
    }
  };

  const filteredMessages = messages.filter(m => filter === 'all' ? true : m.type === filter);

  if (loading) return <div className="flex items-center justify-center h-64 text-indigo-600 font-bold">{t('common.loading')}</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('sidebar.messages') || 'User Messages'}</h1>
          <p className="text-slate-500 mt-1">Review ideas and feedback from your visitors</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {(['all', 'idea', 'feedback'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all
                ${filter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredMessages.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-slate-100">
            <div className="text-5xl mb-4 text-slate-200">📬</div>
            <p className="text-slate-400 font-medium">No messages found matching your criteria</p>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div key={msg._id} className="group bg-white rounded-[2rem] p-8 border border-slate-100 hover:border-indigo-200 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 relative">
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-6">
                  {/* Type Icon */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0
                    ${msg.type === 'idea' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                    {msg.type === 'idea' ? <Lightbulb size={24} /> : <MessageCircle size={24} />}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest
                        ${msg.type === 'idea' ? 'bg-amber-600 text-white' : 'bg-blue-600 text-white'}`}>
                        {msg.type}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        {new Date(msg.createdAt).toLocaleDateString()} at {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-800 font-bold">
                      <User size={14} className="text-slate-400" />
                      {msg.name}
                    </div>
                    <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                      {msg.message}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => handleDelete(msg._id)}
                  className="p-3 rounded-xl bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all group-hover:opacity-100 opacity-0"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Messages;
