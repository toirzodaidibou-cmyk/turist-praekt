import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPlaceById, updatePlace } from '../api/placesApi';
import PlaceForm from '../components/PlaceForm';
import type { Place } from '../types';

const EditPlace: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [place, setPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchPlaceById(id)
      .then(setPlace)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (formData: FormData) => {
    if (!id) throw new Error('No place ID');
    await updatePlace(id, formData);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (error)
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
        <strong>Error:</strong> {error}
      </div>
    );

  if (!place) return null;

  return (
    <PlaceForm
      title={`Edit: ${place.name}`}
      submitLabel="Save Changes"
      initialData={place}
      onSubmit={handleSubmit}
    />
  );
};

export default EditPlace;
