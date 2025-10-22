import mongoose, { Schema, Document } from "mongoose";

export interface IToursCategory extends Document {
  tour_id: number;
  category_id: number;
}

const ToursCategorySchema: Schema = new Schema<IToursCategory>({
  tour_id: {
    type: Number,
    required: true
  },
  category_id: {
    type: Number,
    required: true
  }
}, {
  collection: "tours_categories",
  timestamps: false
});

const ToursCategoryModel = mongoose.model<IToursCategory>("ToursCategory", ToursCategorySchema);
export default ToursCategoryModel;