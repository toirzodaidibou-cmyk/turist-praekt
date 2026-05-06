import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchDashboardStats } from '../api/placesApi';
import type { DashboardStats, Comment } from '../types';

const StatCard: React.FC<{
  label: string;
  value: number | string;
  icon: string;
  color: string;
  bg: string;
}> = ({ label, value, icon, color, bg }) => (
  <div className={`${bg} rounded-2xl p-6 shadow-sm border border-white/10 flex items-center gap-5`}>
    <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center text-2xl shadow-lg`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <h3 className="text-3xl font-bold text-slate-800 mt-0.5">{value}</h3>
    </div>
  </div>
);

function timeAgo(dateStr: string, t: any): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (days > 0) return `${days}d`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}m`;
}

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardStats()
      .then(setStats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (error)
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
        <strong>{t('common.error')}:</strong> {error}
      </div>
    );

  if (!stats) return null;

  const statCards = [
    { label: t('dashboard.totalPlaces'), value: stats.totalPlaces, icon: '🏔️', color: 'bg-indigo-500 text-white', bg: 'bg-white' },
    { label: t('dashboard.totalLikes'), value: stats.totalLikes, icon: '❤️', color: 'bg-rose-500 text-white', bg: 'bg-white' },
    { label: t('dashboard.totalComments'), value: stats.totalComments, icon: '💬', color: 'bg-emerald-500 text-white', bg: 'bg-white' },
    { label: t('dashboard.avgEngagement'), value: stats.totalPlaces ? Math.round((stats.totalLikes + stats.totalComments) / stats.totalPlaces) : 0, icon: '📊', color: 'bg-amber-500 text-white', bg: 'bg-white' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{t('dashboard.title')}</h1>
        <p className="text-slate-500 mt-1">{t('dashboard.welcome')}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Recent Comments */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-800 text-lg">{t('dashboard.recentComments')}</h2>
          <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
            {stats.recentComments.length} {t('dashboard.latest')}
          </span>
        </div>
        {stats.recentComments.length === 0 ? (
          <div className="p-10 text-center text-slate-400">
            <div className="text-4xl mb-2">💬</div>
            {t('dashboard.noComments')}
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {stats.recentComments.map((comment: Comment) => {
              const placeName =
                typeof comment.placeId === 'object' && comment.placeId !== null
                  ? (comment.placeId as { _id: string; name: string }).name
                  : t('dashboard.unknownPlace');
              return (
                <div key={comment._id} className="px-6 py-4 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center text-sm flex-shrink-0">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-slate-700 text-sm">{comment.name}</span>
                      <span className="text-xs text-slate-400">{t('dashboard.on')}</span>
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                        {placeName}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm mt-0.5 truncate">{comment.text}</p>
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0">
                    {timeAgo(comment.createdAt, t)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
