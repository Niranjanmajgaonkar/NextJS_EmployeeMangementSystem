import UserAddressCard from "@/components/user-profile/UserAddressCard";
import UserInfoCard from "@/components/user-profile/UserInfoCard";
import UserMetaCard from "@/components/user-profile/UserMetaCard";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import pool from "../../../../../config/db";

export const metadata: Metadata = {
  title: "Next.js Profile | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Profile page for TailAdmin - Next.js Tailwind CSS Admin Dashboard Template",
};

export default async function Profile() {
  // ------------------------
  // READ JWT FROM COOKIE
  // ------------------------
  const cookieStore = cookies();
  const token = cookieStore.get("auth")?.value;

  if (!token) {
    redirect("/login?message=You are not logged in");
  }
  // ------------------------
  // DECODE JWT (SERVER SIDE)
  // ------------------------
  let decoded: any = null;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET as string);
  } catch (err) {
    console.error("JWT Decode Error:", err);
    redirect("/login");
  }

  // decoded = { id: 1, username: "niranjan", iat: ..., exp: ... }
  const userId = decoded.id;

  // ------------------------
  // GET USER FROM DATABASE
  // ------------------------
  const [data] = await pool.execute("SELECT * FROM users WHERE id = ?", [
    userId,
  ]);

  if (!data || (data as any[]).length === 0) {
    redirect("/login");
  }

  return (
    <div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>
        <div className="space-y-6">
          <UserMetaCard data={data} />
          <UserInfoCard data={data} />
          <UserAddressCard data={data} />
        </div>
      </div>
    </div>
  );
}
