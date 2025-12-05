import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IStaff extends Document {
  name: string;
  email?: string;
  phone?: string;
  photo?: string;
  role: 'peon' | 'clerk' | 'cleaner' | 'security';
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

const StaffSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      lowercase: true,
    },
    phone: {
      type: String,
    },
    photo: {
      type: String,
    },
    role: {
      type: String,
      required: true,
      enum: ['peon', 'clerk', 'cleaner', 'security'],
    },
    bio: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Staff: Model<IStaff> = mongoose.models.Staff || mongoose.model<IStaff>('Staff', StaffSchema);

export default Staff;

