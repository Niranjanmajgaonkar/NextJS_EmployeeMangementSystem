import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
  console.log("MIDDLEWARE →", request.nextUrl.pathname);

  const token = request.cookies.get("authToken")?.value;

  // Allow login page
  if (request.nextUrl.pathname.startsWith("/login")) {
    return NextResponse.next();
  }

  // No token → redirect
  if (!token) {
    console.log("NO TOKEN → REDIRECT");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    await jwtVerify(token, secret);
    console.log("TOKEN VERIFIED");
    return NextResponse.next();
  } catch (err) {
    console.log("INVALID TOKEN → REDIRECT");
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico).*)'],
};


import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getUser } from './lib/auth';
export async function middleware(req: NextRequest) {
const user = await getUser();
if (!user && req.nextUrl.pathname.startsWith('/dashboard')) {
return NextResponse.redirect(new URL('/login', req.url));
}
if (user && (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/register')) {
return NextResponse.redirect(new URL('/dashboard', req.url));
}
return NextResponse.next();
}
export const config = { matcher: ['/dashboard', '/login', '/register'] };   

