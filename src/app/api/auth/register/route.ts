import connectDB from "@/lif/db";
import { NextRequest, NextResponse } from "next/server";
import User from "@/model/user.model";
import bcrypt from "bcryptjs";
export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()
    await connectDB()
    let existingUser = await User.findOne({ email })
    if (existingUser) {
      return new Response(JSON.stringify(
        { message: "User already exists" }),
        { status: 400 })


    }

    if (password.length < 6) {
      return new Response(JSON.stringify(
        { message: "Password must be at least 6 characters long" }),
        { status: 400 })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    return NextResponse.json(newUser, { status: 201 });
  }


  catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error", error: error },
      { status: 500 })

  }

}