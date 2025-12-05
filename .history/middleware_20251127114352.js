import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getUser } from "./lib/auth";

export async function middleware(req: NextRequest) {
  const user = await getUser(); // user logged-in आहे का check करतो

  const path = req.nextUrl.pathname;

  // 1️⃣ Protected routes
  const protectedRoutes = ["/basic-tables", "/dashboard"];

  // If NO USER → block protected routes
  if (!user && protectedRoutes.includes(path)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 2️⃣ If USER already logged in → prevent going to login/register
  if (
    user &&
    (path === "/login" || path === "/register")
  ) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/basic-tables", "/dashboard", "/login", "/register"],
};
