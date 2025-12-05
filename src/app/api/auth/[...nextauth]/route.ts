import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
// import pool from "@/config/db";
import bcrypt from "bcrypt";
import pool from "../../../../../config/db";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const [user]: any = await pool.execute(
          "SELECT * FROM users WHERE email = ?",
          [credentials.email]
        );

        if (user.length === 0) return null;

        const validPassword = await bcrypt.compare(
          credentials.password,
          user[0].password
        );

        if (!validPassword) return null;

        return {
          id: user[0].id,
          name: user[0].name,
          email: user[0].email,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },
});

export { handler as GET, handler as POST };
