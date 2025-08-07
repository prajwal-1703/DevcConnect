// models/Comment.ts
export interface IComment extends Document {
  post: Types.ObjectId;
  user: Types.ObjectId;
  commentText: string;
  createdAt: Date;
}

const CommentSchema = new Schema<IComment>({
  post: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  commentText: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IComment>('Comment', CommentSchema);
import mongoose, { Schema, Document, Types } from 'mongoose';