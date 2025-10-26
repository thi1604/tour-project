import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  fullName: string;
  email: string;
  phone?: string;
  avatar?: string;
  password: string;
  tokenUser: string;
  status: string;
  deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema<IUser>({
  fullName: {
    type: String,
    required: true,
    maxlength: 255
  },
  avatar: {
    type: String,
    default: "https://res.cloudinary.com/dddqj4xho/image/upload/v1722671580/0d64989794b1a4c9d89bff571d3d5842_jrbalx.jpg"
  },
  phone: {
    type: String,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    maxlength: 255
  },
  password: {
    type: String,
    required: true
  },
  tokenUser: {
    type: String
  },
  status: {
    type: String,
    default: "active"
  },
  deleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  collection: "users"
});

const userModel = mongoose.model<IUser>("User", UserSchema);
export default userModel;
