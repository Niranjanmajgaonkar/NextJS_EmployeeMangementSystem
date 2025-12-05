import { compare } from '../../../../lib/bcrypt';
import { signToken } from '../../../../lib/auth';
import { NextRequest, NextResponse } from 'next/server';
import pool from '../../../../../config/db';
export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  const [rows] = await pool.execute('SELECT id, username, password FROM users WHERE username = ?', [username]);
  const user = (rows as any[])[0];
  if (!user || !compare(password, user.password))
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  const token = await signToken({ id: user.id, username: user.username });
  const res = NextResponse.json({ user: { id: user.id, username: user.username } });
  res.cookies.set('auth', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 60 * 60 * 24 * 7 });
  return res;
}
