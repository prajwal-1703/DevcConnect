// models/Conversation.ts
export interface IConversation extends Document {
  participants: Types.ObjectId[]; // user1 and user2
  startedAt: Date;
}

const ConversationSchema = new Schema<IConversation>({
  participants: [{ type: Schema.Types.ObjectId, ref: 'User', required: true }],
  startedAt: { type: Date, default: Date.now },
});

ConversationSchema.index({ participants: 1 }, { unique: true });

export default mongoose.model<IConversation>('Conversation', ConversationSchema);

import mongoose, { Schema, Document, Types } from 'mongoose';