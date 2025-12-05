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
