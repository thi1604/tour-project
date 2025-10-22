import mongoose, { Schema, Document } from "mongoose";

export interface ICategory extends Document {
  title: string;
  image?: string;
  description?: string;
  status?: string;
  position?: number;
  slug: string;
  deleted?: boolean;
  deletedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const CategorySchema: Schema = new Schema<ICategory>({
  title: {
    type: String,
    required: true,
    maxlength: 255
  },
  image: {
    type: String,
    maxlength: 400,
    default: null
  },
  description: {
    type: String
  },
  status: {
    type: String,
    maxlength: 50
  },
  position: {
    type: Number
  },
  slug: {
    type: String,
    required: true,
    maxlength: 255
  },
  deleted: {
    type: Boolean,
    default: false,
  },
  deletedAt: {
    type: Date
  }
}, {
  timestamps: true,
  collection: 'categories'
});

const CategoryModel = mongoose.model<ICategory>("Category", CategorySchema);
export default CategoryModel;