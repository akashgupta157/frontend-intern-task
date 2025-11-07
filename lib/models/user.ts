import { User } from "@/types";
import mongoose, { Schema, models } from "mongoose";

const userSchema = new Schema<User>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

export const UserModel = models.User || mongoose.model<User>("User", userSchema);
