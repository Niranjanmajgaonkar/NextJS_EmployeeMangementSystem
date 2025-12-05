import pool from '../../../../lib/db';
import { hash } from '../../../../lib/bcrypt';
import { signToken } from '../../../../lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const {
      username,
      password,
      name,
      last_name,
      email,
      phone,
      bio,
      country,
      city_state,
      postal_code,
      tax_id,
      role,
      profileImageUrl,
      tearmsAndConditions
    } = await req.json();

    // 🔍 Basic Validation
    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
    }

    if (!profileImageUrl) {
      return NextResponse.json({ error: 'Profile image is required' }, { status: 400 });
    }

    if (!tearmsAndConditions) {
      return NextResponse.json({ error: 'You must accept terms & conditions' }, { status: 400 });
    }

    // 🔍 Check if username already exists
    const [rows]: any = await pool.execute(
      'SELECT id FROM users WHERE username = ?',
      [username]
    );

    if (rows.length > 0) {
      return NextResponse.json({ error: 'Username already taken' }, { status: 409 });
    }

    // 🔐 Hash password
    const hashedPassword = hash(password);

    // 📝 Insert into database with all new fields
    const [insertResult]: any = await pool.execute(
      `INSERT INTO users 
      (username, password, name, last_name, email, phone, bio, country, city_state, postal_code, tax_id, role, profileImageUrl, tearmsAndConditions) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        username,
        hashedPassword,
        name || null,
        last_name || null,
        email || null,
        phone || null,
        bio || null,
        country || null,
        city_state || null,
        postal_code || null,
        tax_id || null,
        role || "User",
        profileImageUrl,
        tearmsAndConditions ? 1 : 0
      ]
    );

    // 📌 Fetch newly created user
    const [newRows]: any = await pool.execute(
      `SELECT id, username, name, last_name, email, phone, bio, country, city_state, postal_code, tax_id, role, profileImageUrl 
       FROM users WHERE id = ?`,
      [insertResult.insertId]
    );

    const user = newRows[0];

    // 🔐 Generate JWT
    const token = await signToken({ id: user.id, username: user.username });

    // 🍪 Store token in cookie
    const res = NextResponse.json({ user });
    res.cookies.set('auth', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return res;

  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
