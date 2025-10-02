import mongoose from "mongoose";

const CustomerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    memberNumber: {
      type: Number,
      required: true,
      unique: true, // ensures each customer has a unique member number
    },
    interests: {
      type: String,
      trim: true, // e.g. "movies, football, gym, gaming"
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

// Prevent recompilation in Next.js
export default mongoose.models.Customer ||
  mongoose.model("Customer", CustomerSchema);
