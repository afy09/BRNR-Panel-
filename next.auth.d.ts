import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      token: string;
      username: string;
      email: string;
    } & DefaultSession["user"];
  }
  interface User {
    token: string;
    username: string;
    email: string;
  }
  interface JWT {
    id: string;
    username: string; // Pastikan username ada di JWT
    token: string;
    email: string;
  }
}
