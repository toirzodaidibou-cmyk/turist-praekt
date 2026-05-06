import mongoose, { Schema, Document } from 'mongoose';

export interface IPlace extends Document {
  slug: string;
  name: string;
  address: string;
  category: 'mountain' | 'lake' | 'river' | 'city' | 'historical' | 'resort';
  rating: number;
  coverImage: string;
  images: string[];
  videos: string[];
  desc: string;
  presentationText: string;
  distance: string;
  transport: string;
  tip: string;
  mapUrl: string;
  likes: number;
  createdAt: Date;
}

const PlaceSchema: Schema = new Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  category: {
    type: String,
    enum: ['mountain', 'lake', 'river', 'city', 'historical', 'resort'],
    default: 'mountain'
  },
  rating: { type: Number, default: 4.5, min: 1, max: 5 },
  coverImage: { type: String },
  images: { type: [String], default: [] },
  videos: { type: [String], default: [] },
  desc: { type: String, required: true },
  presentationText: { type: String, required: true },
  distance: { type: String, required: true },
  transport: { type: String, required: true },
  tip: { type: String, required: true },
  mapUrl: { type: String, required: true },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IPlace>('Place', PlaceSchema);
