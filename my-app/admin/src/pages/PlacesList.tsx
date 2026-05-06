import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { fetchPlaces, deletePlace, fetchComments } from '../api/placesApi';
import type { Place, Comment } from '../types';

const CATEGORY_COLORS: Record<string, string> = {
  mountain: 'bg-blue-100 text-blue-700',
  lake: 'bg-cyan-100 text-cyan-700',
  river: 'bg-teal-100 text-teal-700',
  city: 'bg-purple-100 text-purple-700',
  historical: 'bg-amber-100 text-amber-700',
  resort: 'bg-rose-100 text-rose-700',
};

const IMAGE_BASE = 'http://localhost:5000';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-slate-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-slate-500 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

// Modal for viewing comments
const CommentsModal: React.FC<{
  place: Place;
  onClose: () => void;
}> = ({ place, onClose }) => {
  const { t } = useTranslation();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments(place._id)
      .then(setComments)
      .finally(() => setLoading(false));
  }, [place._id]);

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800">{place.name}</h3>
            <p className="text-sm text-slate-500">{t('places.comments.title')} ({comments.length})</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 text-lg">
            ✕
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-4">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
              <div className="text-3xl mb-2">💬</div>
              {t('places.comments.noComments')}
            </div>
          ) : (
            <div className="space-y-3">
              {comments.map((c) => (
                <div key={c._id} className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center">
                      {c.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-sm text-slate-700">{c.name}</span>
                    <span className="text-xs text-slate-400 ml-auto">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm pl-9">{c.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Delete confirm modal
const DeleteModal: React.FC<{
  place: Place;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}> = ({ place, onConfirm, onCancel, loading }) => {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
        <div className="text-5xl mb-4">🗑️</div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{t('places.delete.title')}</h3>
        <p className="text-slate-500 mb-6">
          {t('places.delete.confirm', { name: place.name })}
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 transition-colors"
          >
            {t('places.delete.cancel')}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors disabled:opacity-60 flex items-center gap-2"
          >
            {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {t('places.delete.deleteBtn')}
          </button>
        </div>
      </div>
    </div>
  );
};

const PlacesList: React.FC = () => {
  const { t } = useTranslation();
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Place | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [commentTarget, setCommentTarget] = useState<Place | null>(null);

  const loadPlaces = () => {
    setLoading(true);
    fetchPlaces()
      .then(setPlaces)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadPlaces(); }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deletePlace(deleteTarget._id);
      setPlaces((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (e) {
      alert('Failed to delete: ' + (e as Error).message);
    } finally {
      setDeleteLoading(false);
    }
  };

  const filtered = places.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter ? p.category === categoryFilter : true;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('places.title')}</h1>
          <p className="text-slate-500 text-sm mt-0.5">{places.length} {t('places.count')}</p>
        </div>
        <Link
          to="/add-place"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-indigo-200"
        >
          <span className="text-lg leading-none">+</span>
          {t('places.addBtn')}
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          <input
            type="text"
            placeholder={t('places.searchPlaceholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white text-slate-700"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white text-slate-700"
        >
          <option value="">{t('places.allCategories')}</option>
          <option value="mountain">{t('categories.mountain')}</option>
          <option value="lake">{t('categories.lake')}</option>
          <option value="river">{t('categories.river')}</option>
          <option value="city">{t('categories.city')}</option>
          <option value="historical">{t('categories.historical')}</option>
          <option value="resort">{t('categories.resort')}</option>
        </select>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
          <strong>{t('common.error')}:</strong> {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl p-16 text-center text-slate-400">
          <div className="text-5xl mb-3">🏔️</div>
          <p className="font-medium">{t('places.noPlaces')}</p>
          <p className="text-sm mt-1">{t('places.adjustFilters')}</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-5 py-4 font-semibold text-slate-600">{t('places.table.place')}</th>
                  <th className="px-5 py-4 font-semibold text-slate-600 hidden md:table-cell">{t('places.table.location')}</th>
                  <th className="px-5 py-4 font-semibold text-slate-600 hidden lg:table-cell">{t('places.table.category')}</th>
                  <th className="px-5 py-4 font-semibold text-slate-600 hidden md:table-cell">{t('places.table.rating')}</th>
                  <th className="px-5 py-4 font-semibold text-slate-600 hidden lg:table-cell">{t('places.table.likes')}</th>
                  <th className="px-5 py-4 font-semibold text-slate-600 text-right">{t('places.table.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((place) => {
                  const img = place.coverImage || (place.images && place.images[0]);
                  const imgSrc = img
                    ? img.startsWith('http')
                      ? img
                      : img.startsWith('/uploads')
                      ? `${IMAGE_BASE}${img}`
                      : img
                    : null;

                  return (
                    <tr key={place._id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                            {imgSrc ? (
                              <img src={imgSrc} alt={place.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xl">🏔️</div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">{place.name}</p>
                            <p className="text-xs text-slate-400 font-mono">{place.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-500 hidden md:table-cell">{place.address}</td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${CATEGORY_COLORS[place.category] || 'bg-slate-100 text-slate-600'}`}>
                          {t(`categories.${place.category}`)}
                        </span>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <StarRating rating={place.rating} />
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <span className="flex items-center gap-1 text-rose-500 font-semibold">
                          ❤️ {place.likes}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => setCommentTarget(place)}
                            title={t('places.comments.title')}
                            className="p-2 rounded-lg hover:bg-indigo-50 text-indigo-400 hover:text-indigo-600 transition-colors"
                          >
                            💬
                          </button>
                          <Link
                            to={`/edit-place/${place._id}`}
                            title={t('form.submit').replace(t('form.submit').split(' ')[0], '').trim() || 'Edit'}
                            className="p-2 rounded-lg hover:bg-blue-50 text-blue-400 hover:text-blue-600 transition-colors"
                          >
                            ✏️
                          </Link>
                          <button
                            onClick={() => setDeleteTarget(place)}
                            title={t('homeManagement.remove')}
                            className="p-2 rounded-lg hover:bg-red-50 text-red-400 hover:text-red-600 transition-colors"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modals */}
      {deleteTarget && (
        <DeleteModal
          place={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteLoading}
        />
      )}
      {commentTarget && (
        <CommentsModal place={commentTarget} onClose={() => setCommentTarget(null)} />
      )}
    </div>
  );
};

export default PlacesList;
