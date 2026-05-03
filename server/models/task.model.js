import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [80, "Title cannot exceed 80 characters"],
    },

    description: {
      type: String,
      trim: true,
      maxlength: [150, "Description cannot exceed 150 characters"],
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
      required: true,
    },

    status: {
      type: String,
      enum: ["to-do", "in-progress", "completed"],
      default: "to-do",
      required: true,
    },

    dueDate: {
      type: Date,
      default: Date.now,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
      index: true,
    },
  },
  { timestamps: true },
);

// optional: prevent same user from creating duplicate task titles
taskSchema.index({ user: 1, title: 1 }, { unique: true });

export default mongoose.model("Task", taskSchema);
