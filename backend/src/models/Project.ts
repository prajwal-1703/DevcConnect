// models/Project.ts
export interface IProject extends Document {
  user: Types.ObjectId;
  title: string;
  description?: string;
  githubLink?: string;
  imageUrl?: string;
  createdAt: Date;
}

const ProjectSchema = new Schema<IProject>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  githubLink: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IProject>('Project', ProjectSchema);
import mongoose, { Schema, Document, Types } from 'mongoose';