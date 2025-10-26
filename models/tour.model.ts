import mongoose, { Schema, Document } from "mongoose";

export interface ITour extends Document {
  title: string;
  code?: string;
  images: string;
  price?: number;
  discount?: number;
  information?: string;
  schedule?: string;
  timeStart?: string;
  stock?: number;
  status?: string;
  position?: number;
  slug: string;
  deleted?: boolean;
  deletedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const TourSchema: Schema = new Schema<ITour>({
  title: {
    type: String,
    required: true,
    maxlength: 255
  },
  code: {
    type: String,
    maxlength: 20
  },
  images: {
    type: String,
    required: true,
    maxlength: 500
  },
  price: {
    type: Number
  },
  discount: {
    type: Number
  },
  information: {
    type: String,
    maxlength: 300
  },
  schedule: {
    type: String,
    maxlength: 300
  },
  timeStart: {
    type: String
  },
  stock: {
    type: Number
  },
  status: {
    type: String,
    maxlength: 10,
    default: "active"
  },
  position: {
    type: Number
  },
  slug: {
    type: String,
    required: true,
    maxlength: 30
  },
  deleted: {
    type: Boolean,
    default: false
  },
  deletedAt: {
    type: Date
  }
}, {
  collection: "tours",
  timestamps: true
});

const TourModel = mongoose.model<ITour>("Tours", TourSchema);
export default TourModel;