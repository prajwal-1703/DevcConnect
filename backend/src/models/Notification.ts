// models/Notification.ts
export interface INotification extends Document {
  user: Types.ObjectId;
  sender: Types.ObjectId;
  post?: Types.ObjectId;
  type: 'like' | 'comment' | 'follow';
  seen: boolean;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  post: { type: Schema.Types.ObjectId, ref: 'Post' },
  type: { type: String, enum: ['like', 'comment', 'follow'], required: true },
  seen: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<INotification>('Notification', NotificationSchema);
import mongoose, { Schema, Document, Types } from 'mongoose';