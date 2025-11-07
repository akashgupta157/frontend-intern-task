import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { UserModel } from "@/lib/models/user";
import bcrypt from "bcrypt";

export async function GET(req: Request) {
  await connectDB();
  const userId = req.headers.get("id");

  const user = await UserModel.findById(userId).select("-password");
  if (!user)
    return NextResponse.json({ message: "User not found" }, { status: 404 });

  return NextResponse.json(user);
}

export async function PUT(req: Request) {
  await connectDB();
  const userId = req.headers.get("id");
  const { name, email, password } = await req.json();
  const updateData: Record<string, unknown> = {};

  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (password) {
    const hash = await bcrypt.hash(password, 10);
    updateData.passwordHash = hash;
  }

  const updatedUser = await UserModel.findByIdAndUpdate(userId, updateData, {
    new: true,
  }).select("-password");

  return NextResponse.json({
    message: "Profile updated successfully",
    user: updatedUser,
  });
}
