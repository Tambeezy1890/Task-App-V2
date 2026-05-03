import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "The email is required"],
      unique: [true, "Email is already registered"],
      match: [/.+\@.+\..+/],
    },
    username: {
      type: String,
      unique: [true, "username is already taken"],
      minLength: [3, "Username has to be more than 2 characters"],
      maxLength: [30, "Username is too long"],
      required: true,
    },
    password: {
      type: String,
      minLength: [3, "Username has to be more than 2 characters"],
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
