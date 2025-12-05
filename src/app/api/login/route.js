import { NextResponse } from "next/server";
import pool from "../../../../config/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // 1. Check user exists
    const [rows] = await pool.execute(
      "SELECT * FROM users WHERE email = ? LIMIT 1",
      [email]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const dbUser = rows[0];

    // 2. Compare hashed password using bcrypt
    const isValidPassword = await bcrypt.compare(password, dbUser.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    // 3. Create JWT
    const token = jwt.sign(
      { id: dbUser.id, email: dbUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 4. Create response
    const response = NextResponse.json(
      { message: "Login successful" },
      { status: 200 }
      
    );

    // 5. Set secure cookie
    response.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error("🔥 EXACT LOGIN ERROR:", error.message);
    console.error("🔥 FULL ERROR OBJECT:", error);

    return NextResponse.json(
      { error: "Server Error", details: error.message },
      { status: 500 }
    );
}
}
