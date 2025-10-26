import mongoose, { Schema, Document } from "mongoose";

export interface IToursCategory extends Document {
  tour_id: string;
  category_id: string;
}

const ToursCategorySchema: Schema = new Schema<IToursCategory>({
  tour_id: {
    type: String,
    required: true
  },
  category_id: {
    type: String,
    required: true
  }
}, {
  collection: "tours_categories",
  timestamps: false
});

const ToursCategoryModel = mongoose.model<IToursCategory>("ToursCategory", ToursCategorySchema);
export default ToursCategoryModel;