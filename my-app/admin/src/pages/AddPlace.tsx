import React from 'react';
import { createPlace } from '../api/placesApi';
import PlaceForm from '../components/PlaceForm';

const AddPlace: React.FC = () => {
  const handleSubmit = async (formData: FormData) => {
    await createPlace(formData);
  };

  return (
    <PlaceForm
      title="Add New Tourism Place"
      submitLabel="Create Place"
      onSubmit={handleSubmit}
    />
  );
};

export default AddPlace;
