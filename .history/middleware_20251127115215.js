import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { getUser } from "./lib/auth";

export async function middleware(req) {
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

hey my authorization system is not working properly
export const config = {
  matcher: ["/basic-tables", "/dashboard", "/login", "/register"],
};
