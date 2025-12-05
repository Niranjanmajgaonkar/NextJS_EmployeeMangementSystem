console.log("Middleware file is being read");

import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
  console.log("Middleware is executing for:", request.nextUrl.pathname);
  const token = request.cookies.get("authToken")?.value;
  console.log("Token:", token);
  console.log("Request nextUrl:", request.nextUrl);

  if (request.nextUrl.pathname === "/login") {
    return NextResponse.next();
  }

  // If no token → redirect to login
  if (!token) {
    console.log("No token, redirecting to login");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    await jwtVerify(token, secret);
    console.log("Token verified");
    return NextResponse.next();
  } catch (error) {
    console.log("Token verification failed, redirecting to login");
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
