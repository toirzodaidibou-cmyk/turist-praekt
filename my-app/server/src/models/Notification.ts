import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  type: 'like' | 'comment';
  placeId: mongoose.Types.ObjectId;
  placeName: string; // Store name to avoid extra population if not needed
  message: string;
  isRead: boolean;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema({
  type: { type: String, enum: ['like', 'comment'], required: true },
  placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
  placeName: { type: String, required: true },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<INotification>('Notification', NotificationSchema);
