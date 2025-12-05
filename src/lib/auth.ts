import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function signToken(payload: Record<string, unknown>) {
  // jose expects JWTPayload but we're using a plain object for app-level data.
  // Cast to any to satisfy the lib types while keeping runtime behavior.
  return await new SignJWT(payload as any)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(secret);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { id: number; username: string };
  } catch {
    return null;
  } 
}

export async function getUser() {
  const cookieStore = await cookies();
  


  const token = cookieStore.get('auth')?.value;
  if (!token) return null;
  return verifyToken(token);
}
