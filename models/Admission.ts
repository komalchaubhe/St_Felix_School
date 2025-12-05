import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAdmission extends Document {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  address: string;
  previousSchool?: string;
  classApplyingFor: string;
  document?: string; // PDF URL
  status: 'pending' | 'selected' | 'rejected';
  interviewDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AdmissionSchema: Schema = new Schema(
  {
    studentName: {
      type: String,
      required: true,
    },
    parentName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
    },
    address: {
      type: String,
      required: true,
    },
    previousSchool: {
      type: String,
    },
    classApplyingFor: {
      type: String,
      required: true,
    },
    document: {
      type: String,
    },
    status: {
      type: String,
      enum: ['pending', 'selected', 'rejected'],
      default: 'pending',
    },
    interviewDate: {
      type: Date,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Admission: Model<IAdmission> = mongoose.models.Admission || mongoose.model<IAdmission>('Admission', AdmissionSchema);

export default Admission;

