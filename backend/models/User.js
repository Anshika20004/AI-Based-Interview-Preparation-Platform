import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // BASIC AUTH FIELDS
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      minlength: 6
    },

    // 👇 PROFILE FIELDS (STEP 2 ke liye)
    skills: {
      type: [String],
      default: []
    },

    targetRole: {
      type: String,
      default: ""
    },

    experience: {
      type: String,
      default: ""
    },

    // ROLE (future admin use)
    role: {
      type: String,
      default: "candidate"
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
