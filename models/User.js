import { model, models, Schema } from "mongoose";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    profilePic: { type: String },
    bio: { type: String, maxlength: 250 },
    googleId: { type: String, unique: true},
    roadMaps: [{ type: mongoose.Schema.Types.ObjectId, ref: "Roadmap" }],
  },
  { timestamps: true },
);

const User = models.User || model("User", userSchema);
export default User;
