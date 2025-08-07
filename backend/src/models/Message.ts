// models/Message.ts
export interface IMessage extends Document {
  conversation: Types.ObjectId;
  sender: Types.ObjectId;
  messageText?: string;
  imageUrl?: string;
  codeSnippet?: string;
  sentAt: Date;
  isSeen: boolean;
  isDelivered: boolean;
}

const MessageSchema = new Schema<IMessage>({
  conversation: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  messageText: String,
  imageUrl: String,
  codeSnippet: String,
  sentAt: { type: Date, default: Date.now },
  isSeen: { type: Boolean, default: false },
  isDelivered: { type: Boolean, default: true },
});

export default mongoose.model<IMessage>('Message', MessageSchema);
import mongoose, { Schema, Document, Types } from 'mongoose';