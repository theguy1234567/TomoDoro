import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      trim: true,
      default: "Noname123",
    },

    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },

    passwordHash: {
      type: String,
      required: true,
      select: false, //so that the it wont return the hashed password
    },

    isPremium: {
      type: Boolean,
      default: false,
    },

    totalSessions: {
      type: Number,
      default: 0,
    },

    totalFocusSeconds: {
      type: Number,
      default: 0,
    },
    currentStreak: {
      type: Number,
      default: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
