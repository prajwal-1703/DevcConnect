// models/Post.ts
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IPost extends Document {
  user: Types.ObjectId;
  content: string;
  imageUrl?: string;
  createdAt: Date;
}

const PostSchema = new Schema<IPost>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IPost>('Post', PostSchema);
