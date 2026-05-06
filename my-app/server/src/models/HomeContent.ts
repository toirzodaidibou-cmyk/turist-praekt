import mongoose, { Schema, Document } from 'mongoose';

export interface IHomeContent extends Document {
  sectionKey: string; // e.g. 'hero', 'history', 'stats'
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
  order: number;
  isActive: boolean;
}

const HomeContentSchema: Schema = new Schema({
  sectionKey: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  subtitle: { type: String },
  description: { type: String },
  images: { type: [String], default: [] },
  videos: { type: [String], default: [] },
  items: [{
    title: String,
    description: String,
    image: String,
    icon: String,
    link: String
  }],
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
});

export default mongoose.model<IHomeContent>('HomeContent', HomeContentSchema);
