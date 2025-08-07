// models/Follow.ts
export interface IFollow extends Document {
  follower: Types.ObjectId;
  following: Types.ObjectId;
  followedAt: Date;
}

const FollowSchema = new Schema<IFollow>({
  follower: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  following: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  followedAt: { type: Date, default: Date.now },
});

FollowSchema.index({ follower: 1, following: 1 }, { unique: true });

export default mongoose.model<IFollow>('Follow', FollowSchema);
import mongoose, { Schema, Document, Types } from 'mongoose';