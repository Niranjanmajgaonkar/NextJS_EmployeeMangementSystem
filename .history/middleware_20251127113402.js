import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
  console.log("Middleware hit:", request.nextUrl.pathname);

  const token = request.cookies.get("authToken")?.value;
  console.log("Token:", token);

  // Allow login route
  if (request.nextUrl.pathname === "/login") {
    return NextResponse.next();
  }

  // If no token → force redirect
  if (!token) {
    console.log("No token → redirecting");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    await jwtVerify(token, secret);
    console.log("Token verified");
    return NextResponse.next();
  } catch (error) {
    console.log("Invalid token → redirect");
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ['/basic-tables/:path*'],
};
