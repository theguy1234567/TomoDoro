import ConnectToDb from "@/dbconfig/connect";
import User from "@/models/User.model";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await ConnectToDb();

    const reqBody = await req.json();
    const { email, password } = reqBody;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 },
      );
    }

    // Find user and explicitly include passwordHash
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+passwordHash");

    if (!existingUser) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.passwordHash,
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Return user details (excluding passwordHash)
    return NextResponse.json(
      {
        message: "User signed in successfully",
        user: {
          id: existingUser._id,
          username: existingUser.username,
          email: existingUser.email,
          isPremium: existingUser.isPremium,
          totalSessions: existingUser.totalSessions,
          totalFocusSeconds: existingUser.totalFocusSeconds,
          currentStreak: existingUser.currentStreak,
          longestStreak: existingUser.longestStreak,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Signin API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong while signing in" },
      { status: 500 },
    );
  }
}
