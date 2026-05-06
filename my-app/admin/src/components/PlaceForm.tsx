import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Place } from '../types';

const IMAGE_BASE = 'http://localhost:5000';

interface PlaceFormProps {
  initialData?: Partial<Place>;
  onSubmit: (formData: FormData) => Promise<void>;
  submitLabel: string;
  title: string;
}

const CATEGORIES = ['mountain', 'lake', 'river', 'city', 'historical', 'resort'] as const;

type FieldProps = {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
};
const Field: React.FC<FieldProps> = ({ label, required, hint, children }) => (
  <div>
    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    {children}
    {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
  </div>
);

const inputCls = "w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-700 bg-white placeholder-slate-300 transition-all";
const textareaCls = `${inputCls} resize-none`;

const PlaceForm: React.FC<PlaceFormProps> = ({ initialData, onSubmit, submitLabel, title }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form fields
  const [name, setName] = useState(initialData?.name || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [address, setAddress] = useState(initialData?.address || '');
  const [category, setCategory] = useState<string>(initialData?.category || 'mountain');
  const [rating, setRating] = useState<number>(initialData?.rating ?? 4.5);
  const [desc, setDesc] = useState(initialData?.desc || '');
  const [presentationText, setPresentationText] = useState(initialData?.presentationText || '');
  const [distance, setDistance] = useState(initialData?.distance || '');
  const [transport, setTransport] = useState(initialData?.transport || '');
  const [tip, setTip] = useState(initialData?.tip || '');
  const [mapUrl, setMapUrl] = useState(initialData?.mapUrl || '');
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || '');
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [imageUrls, setImageUrls] = useState<string>('');
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(initialData?.images || []);
  const [newVideoFiles, setNewVideoFiles] = useState<File[]>([]);
  const [videoPreviews, setVideoPreviews] = useState<string[]>([]);
  const [existingVideos, setExistingVideos] = useState<string[]>(initialData?.videos || []);

  // Auto-generate slug from name for new places
  useEffect(() => {
    if (!initialData?.slug && name) {
      setSlug(
        name.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '_').substring(0, 50)
      );
    }
  }, [name, initialData?.slug]);

  const handleCoverFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setCoverPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const total = existingImages.length + newFiles.length + files.length;
    if (total > 50) {
      alert('Maximum 50 images allowed per place.');
      return;
    }
    setNewFiles((prev) => [...prev, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => setFilePreviews((prev) => [...prev, reader.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const removeExistingImage = (idx: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const removeNewFile = (idx: number) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== idx));
    setFilePreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setNewVideoFiles((prev) => [...prev, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => setVideoPreviews((prev) => [...prev, reader.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const removeExistingVideo = (idx: number) => {
    setExistingVideos((prev) => prev.filter((_, i) => i !== idx));
  };

  const removeNewVideo = (idx: number) => {
    setNewVideoFiles((prev) => prev.filter((_, i) => i !== idx));
    setVideoPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append('name', name);
      fd.append('slug', slug);
      fd.append('address', address);
      fd.append('category', category);
      fd.append('rating', String(rating));
      fd.append('desc', desc);
      fd.append('presentationText', presentationText);
      fd.append('distance', distance);
      fd.append('transport', transport);
      fd.append('tip', tip);
      fd.append('mapUrl', mapUrl);

      // Handle cover image (URL or File)
      fd.append('coverImage', coverImage);
      if (coverFile) fd.append('coverImage', coverFile);

      // Combine existing images + URL-typed images
      const addedUrls = imageUrls
        .split('\n')
        .map((u) => u.trim())
        .filter(Boolean);
      
      const combinedImages = [...existingImages, ...addedUrls];
      
      // We send the existing/URL images as a comma-separated string
      fd.append('images', combinedImages.join(','));

      // New files are appended as 'images' fields (Multer handles this)
      newFiles.forEach((file) => fd.append('images', file));

      // Handle videos
      fd.append('videos', existingVideos.join(','));
      newVideoFiles.forEach((file) => fd.append('videos', file));

      await onSubmit(fd);
      navigate('/places');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
        <p className="text-slate-500 mt-1 text-sm">TajikWonders Admin Control</p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm">
          <strong>{t('common.error')}:</strong> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-slate-700 text-base border-b border-slate-100 pb-3">📍 {t('form.basicInfo')}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label={t('form.placeName')} required>
              <input
                type="text"
                className={inputCls}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Lake Iskanderkul"
                required
              />
            </Field>
            <Field label={t('form.slug')} hint={t('form.slugHint')}>
              <input
                type="text"
                className={inputCls}
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="lake_iskanderkul"
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label={t('form.location')} required>
              <input
                type="text"
                className={inputCls}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Fann Mountains, Tajikistan"
                required
              />
            </Field>
            <Field label={t('form.category')} required>
              <select
                className={inputCls}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="capitalize">{t(`categories.${c}`)}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label={t('form.distance')} required>
              <input
                type="text"
                className={inputCls}
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="e.g. ~ 135 km (3.5 hours drive)"
                required
              />
            </Field>
            <Field label={`${t('form.rating')}: ${rating}`} required>
              <input
                type="range"
                min="1"
                max="5"
                step="0.1"
                value={rating}
                onChange={(e) => setRating(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 mt-2"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1.0</span><span>3.0</span><span>5.0</span>
              </div>
            </Field>
          </div>
        </div>

        {/* Descriptions */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-slate-700 text-base border-b border-slate-100 pb-3">📝 {t('form.descriptions')}</h2>

          <Field label={t('form.shortDesc')} required hint={`${t('form.wordCount')}: ${wordCount(desc)}/120`}>
            <textarea
              className={`${textareaCls} h-28`}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Brief, tourism-friendly description highlighting key attractions..."
              required
            />
          </Field>

          <Field label={t('form.presentation')} required hint={t('form.presentationHint')}>
            <textarea
              className={`${textareaCls} h-40`}
              value={presentationText}
              onChange={(e) => setPresentationText(e.target.value)}
              placeholder="Immersive, evocative writing about the destination..."
              required
            />
          </Field>
        </div>

        {/* Practical Info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-slate-700 text-base border-b border-slate-100 pb-3">🚌 {t('form.practicalInfo')}</h2>

          <Field label={t('form.transport')} required>
            <textarea
              className={`${textareaCls} h-24`}
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              placeholder="How to get there from Dushanbe..."
              required
            />
          </Field>

          <Field label={t('form.tips')} required>
            <textarea
              className={`${textareaCls} h-24`}
              value={tip}
              onChange={(e) => setTip(e.target.value)}
              placeholder="Best time to visit, what to bring, local advice..."
              required
            />
          </Field>

          <Field label={t('form.mapUrl')} required hint="Paste the Google Maps embed URL (iframe src).">
            <input
              type="url"
              className={inputCls}
              value={mapUrl}
              onChange={(e) => setMapUrl(e.target.value)}
              placeholder="https://www.google.com/maps/embed?pb=..."
              required
            />
          </Field>
        </div>

        {/* Cover Image */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-slate-700 text-base border-b border-slate-100 pb-3">🎴 {t('form.coverImage', 'Cover Image')}</h2>
          
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0 relative group">
              {(coverPreview || coverImage) ? (
                <img 
                  src={coverPreview || (coverImage.startsWith('http') ? coverImage : `${IMAGE_BASE}${coverImage}`)} 
                  alt="Cover" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-sm">
                  <span className="text-3xl mb-2">🖼️</span>
                  No image
                </div>
              )}
              {(coverPreview || coverImage) && (
                <button
                  type="button"
                  onClick={() => { setCoverFile(null); setCoverPreview(null); setCoverImage(''); }}
                  className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex-1 space-y-4">
              <Field label={t('form.coverUrl', 'Cover Image URL')} hint="Paste a direct image link (Unsplash, etc.)">
                <input
                  type="url"
                  className={inputCls}
                  value={coverImage}
                  onChange={(e) => { setCoverImage(e.target.value); setCoverFile(null); setCoverPreview(null); }}
                  placeholder="https://images.unsplash.com/..."
                />
              </Field>
              
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverFileChange}
                  className="hidden"
                  id="cover-upload"
                />
                <label 
                  htmlFor="cover-upload"
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors"
                >
                  📁 Upload from computer
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-slate-700 text-base border-b border-slate-100 pb-3">🖼️ {t('form.images')}</h2>

          {/* Existing images */}
          {existingImages.length > 0 && (
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">{t('form.currentImages')}</p>
              <div className="flex flex-wrap gap-3">
                {existingImages.map((img, idx) => {
                  const src = img.startsWith('http') ? img : img.startsWith('/uploads') ? `${IMAGE_BASE}${img}` : img;
                  return (
                    <div key={idx} className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-100 group">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* New file uploads */}
          {filePreviews.length > 0 && (
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">{t('form.newUploads')}</p>
              <div className="flex flex-wrap gap-3">
                {filePreviews.map((preview, idx) => (
                  <div key={idx} className="relative w-24 h-24 rounded-xl overflow-hidden bg-slate-100 group">
                    <img src={preview} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeNewFile(idx)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all"
          >
            <div className="text-3xl mb-2">📁</div>
            <p className="font-medium text-slate-600">{t('form.clickUpload')}</p>
            <p className="text-xs text-slate-400 mt-1">{t('form.uploadHint')}</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Or paste URLs */}
          <Field label={t('form.addUrl')} hint="Use high-quality Unsplash or other direct image links.">
            <textarea
              className={`${textareaCls} h-24 font-mono text-xs`}
              value={imageUrls}
              onChange={(e) => setImageUrls(e.target.value)}
              placeholder={`https://images.unsplash.com/...\nhttps://images.unsplash.com/...`}
            />
          </Field>
        </div>

        {/* Videos Section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <h2 className="font-bold text-slate-700 text-base border-b border-slate-100 pb-3">🎥 {t('form.videos', 'Video Gallery')}</h2>

          {/* Existing videos */}
          {existingVideos.length > 0 && (
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">{t('form.currentVideos', 'Current Videos')}</p>
              <div className="flex flex-wrap gap-4">
                {existingVideos.map((vid, idx) => {
                  const src = vid.startsWith('http') ? vid : `${IMAGE_BASE}${vid}`;
                  return (
                    <div key={idx} className="relative w-48 rounded-xl overflow-hidden bg-slate-100 group">
                      <video src={src} className="w-full h-32 object-cover" />
                      <button
                        type="button"
                        onClick={() => removeExistingVideo(idx)}
                        className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* New video uploads */}
          {videoPreviews.length > 0 && (
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">{t('form.newVideoUploads', 'New Video Uploads')}</p>
              <div className="flex flex-wrap gap-4">
                {videoPreviews.map((preview, idx) => (
                  <div key={idx} className="relative w-48 rounded-xl overflow-hidden bg-slate-100 group">
                    <video src={preview} className="w-full h-32 object-cover" />
                    <button
                      type="button"
                      onClick={() => removeNewVideo(idx)}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload area */}
          <div
            onClick={() => document.getElementById('video-upload')?.click()}
            className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all"
          >
            <div className="text-3xl mb-2">🎬</div>
            <p className="font-medium text-slate-600">{t('form.clickUploadVideo', 'Click to upload videos')}</p>
            <p className="text-xs text-slate-400 mt-1">MP4, WebM or MOV (Max 100MB)</p>
            <input
              id="video-upload"
              type="file"
              accept="video/*"
              multiple
              className="hidden"
              onChange={handleVideoChange}
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pb-6">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors shadow-sm shadow-indigo-200 disabled:opacity-60"
          >
            {submitting && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {t('form.submit')}
          </button>
          <button
            type="button"
            onClick={() => navigate('/places')}
            className="px-8 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
          >
            {t('form.cancel')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PlaceForm;
