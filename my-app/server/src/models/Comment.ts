import mongoose, { Schema, Document } from 'mongoose';

export interface IComment extends Document {
  placeId: mongoose.Types.ObjectId;
  name: string;
  text: string;
  createdAt: Date;
}

const CommentSchema: Schema = new Schema({
  placeId: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
  name: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IComment>('Comment', CommentSchema);
