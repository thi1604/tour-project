import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  code: string;
  fullName: string;
  email: string;
  phone: string;
  note?: string;
  status: string;
  deleted?: boolean;
  deletedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const OrderSchema: Schema = new Schema<IOrder>({
  code: {
    type: String,
    required: true,
    maxlength: 20
  },
  fullName: {
    type: String,
    required: true,
    maxlength: 60
  },
  email: {
    type: String,
    required: true,
    maxlength: 60
  },
  phone: {
    type: String,
    required: true,
    maxlength: 20
  },
  note: {
    type: String,
    maxlength: 300
  },
  status: {
    type: String,
    required: true,
    maxlength: 10
  },
  deleted: {
    type: Boolean,
    default: false
  },
  deletedAt: {
    type: Date
  }
}, {
  collection: "orders",
  timestamps: true
});

const OrderModel = mongoose.model<IOrder>("Order", OrderSchema);
export default OrderModel;