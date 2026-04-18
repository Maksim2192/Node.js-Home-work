import { model } from 'mongoose';
import { Schema } from 'mongoose';

const StudentSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, 
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ['male', 'female', 'other'],
    },
    avgMark: {
      type: Number,
      required: true,
    },
    onDuty: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

StudentSchema.index(
  { name: "text" },
  {
    name: "StudentTextIndex",
    weights: { name: 10 },
    default_language: "english",
  }
);


export const Student = model('Student', StudentSchema, 'Students');