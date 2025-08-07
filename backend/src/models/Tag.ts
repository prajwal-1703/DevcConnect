// models/Tag.ts
export interface ITag extends Document {
  tagName: string;
}

const TagSchema = new Schema<ITag>({
  tagName: { type: String, required: true, unique: true },
});

export default mongoose.model<ITag>('Tag', TagSchema);
import mongoose, { Schema, Document } from 'mongoose';

/*
    In PostSchema, add:
    tags: [{ type: Schema.Types.ObjectId, ref: 'Tag' }]
*/