import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISubject extends Document {
  name: string;
  teacherId: mongoose.Types.ObjectId;
}

export interface ITimetable extends Document {
  day: string;
  periods: Array<{
    time: string;
    subject: string;
    teacherId: mongoose.Types.ObjectId;
  }>;
}

export interface IClass extends Document {
  className: string; // e.g., "Class 5 - A"
  classNumber: number; // 1-10
  section: string; // A or B
  classTeacher: mongoose.Types.ObjectId;
  students: mongoose.Types.ObjectId[];
  subjects: ISubject[];
  timetable: ITimetable[];
  syllabus?: string; // PDF URL
  holidayHomework?: string; // PDF URL
  announcements: Array<{
    title: string;
    content: string;
    date: Date;
    author: mongoose.Types.ObjectId;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
  },
  teacherId: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true,
  },
});

const TimetableSchema: Schema = new Schema({
  day: {
    type: String,
    required: true,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  periods: [
    {
      time: {
        type: String,
        required: true,
      },
      subject: {
        type: String,
        required: true,
      },
      teacherId: {
        type: Schema.Types.ObjectId,
        ref: 'Teacher',
        required: true,
      },
    },
  ],
});

const ClassSchema: Schema = new Schema(
  {
    className: {
      type: String,
      required: true,
      unique: true,
    },
    classNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    section: {
      type: String,
      required: true,
      enum: ['A', 'B'],
    },
    classTeacher: {
      type: Schema.Types.ObjectId,
      ref: 'Teacher',
      required: true,
    },
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    subjects: [SubjectSchema],
    timetable: [TimetableSchema],
    syllabus: {
      type: String,
    },
    holidayHomework: {
      type: String,
    },
    announcements: [
      {
        title: {
          type: String,
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        date: {
          type: Date,
          default: Date.now,
        },
        author: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Class: Model<IClass> = mongoose.models.Class || mongoose.model<IClass>('Class', ClassSchema);

export default Class;

