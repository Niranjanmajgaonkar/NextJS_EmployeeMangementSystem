import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";
import pool from "../../../../config/db";

export async function POST(request) {
  try {
    const body = await request.json();
    const { fname, lname, email, password, tearmsAndConditions } = body;

    // Check missing fields
    if (!fname || !lname || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required!" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert
    const [result] = await pool.query(
      `INSERT INTO users (name, last_name, email, password, tearmsAndConditions)
       VALUES (?, ?, ?, ?, ?)`,
      [fname, lname, email, hashedPassword, tearmsAndConditions ? 1 : 0]
    );

    return NextResponse.json(
      { message: "User registered successfully!", userId: result.insertId },
      { status: 200 }
    );
  } catch (err) {
    console.log(err);

    if (err.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "Email already exists!" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Server error!" },
      { status: 500 }
    );
  }
}
