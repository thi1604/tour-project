import mongoose, { Schema, Document } from "mongoose";

export interface IOrderItem extends Document {
  tourId: number;
  orderId: number;
  quantity: number;
  price: number;
  discount: number;
  timeStart?: string;
}

const OrderItemSchema: Schema = new Schema<IOrderItem>({
  tourId: {
    type: Number,
    required: true
  },
  orderId: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    required: true
  },
  timeStart: {
    type: String
  }
}, {
  collection: "order_item",
  timestamps: false
});

const OrderItemModel = mongoose.model<IOrderItem>("OrderItem", OrderItemSchema);
export default OrderItemModel;