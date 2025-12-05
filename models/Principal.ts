import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPrincipal extends Document {
  name: string;
  photo: string;
  about: string;
  vision: string;
  mission: string;
  tenureStart: Date;
  tenureEnd?: Date;
  isCurrent: boolean;
  achievements?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const PrincipalSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    photo: {
      type: String,
      required: true,
    },
    about: {
      type: String,
      required: true,
    },
    vision: {
      type: String,
      required: true,
    },
    mission: {
      type: String,
      required: true,
    },
    tenureStart: {
      type: Date,
      required: true,
    },
    tenureEnd: {
      type: Date,
    },
    isCurrent: {
      type: Boolean,
      default: true,
    },
    achievements: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Principal: Model<IPrincipal> = mongoose.models.Principal || mongoose.model<IPrincipal>('Principal', PrincipalSchema);

export default Principal;

