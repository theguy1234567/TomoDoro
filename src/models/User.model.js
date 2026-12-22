import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      trim: true,
      default: "NewUser",
      required: true,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      unique: true,
      required: true,
    },
    subscription: {
      type: Boolean,
      default: false,
    },
    wallpaper: {
      type: String,
      default:
        "https://unsplash.com/photos/boats-on-chicago-river-at-dusk-Ujq81gKtv_c",
    },
    theme: {
      type: String,
      enum: ["Light", "Dark"],
      default: "Light",
    },
  },
  { timestamps: true },
);

const User = mongoose.models.users || mongoose.model("users", UserSchema);

export default User;
