import ConnectToDb from "@/dbconfig/connect";
import User from "@/models/User.model";
import bcrypt from "bcryptjs";

import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await ConnectToDb();
    const reqBody = await req.json();

    const { username, email, password } = reqBody;

    if (!email || !password || !username) {
      return NextResponse.json(
        {
          message: "All fields are requried",
        },
        { status: 400 },
      );
    }

    const existingUser = await User.findOne({
      email: email,
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "user with this email already exists",
        },
        { status: 409 },
      );
    }
    //hasing password
    const salt = await bcrypt.genSalt(12);
    console.log("generating salt");

    const hashedPassword = await bcrypt.hash(password, salt);
    console.log("Password hashed");

    //creating a new user

    console.log("creating new user");
    const newUser = new User({
      username,
      email,
      passwordHash: hashedPassword,
    });
    console.log("User created Saving...");

    const savedUser = await newUser.save();
    console.log("User saved");

    return NextResponse.json(
      { message: "User created sucessfuly", savedUser },
      { status: 201 },
    );
  } catch (error) {
    console.error("Signup API Error:", error);

    //if two people send the signup at the same time , then mongo will give dupliate key error when the await.findOne happens so this block will run at that time
    if (error.code === 11000) {
      return NextResponse.json(
        { message: "Email already registered" },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { error: "somethig went wrong while signin up", error },
      { status: 500 },
    );
  }
}
