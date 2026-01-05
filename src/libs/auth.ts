import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24,
    updateAge: 60 * 60 * 24,
  },
  pages: {
    signIn: "/signin",
  },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email atau password tidak boleh kosong.");
        }

        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/brnr/v-1/administrator/auth/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          if (!res.ok) {
            const errorData = await res.json();
            console.error("Backend error:", errorData);
            throw new Error(errorData.message || "Login gagal.");
          }

          const data = await res.json();

          if (data?.data?.token) {
            return {
              id: data.data.id,
              email: data.data.email,
              username: data.data.username,
              token: data.data.token,
            };
          }

          return null;
        } catch (error) {
          console.error("Login error:", error);
          throw new Error("Terjadi kesalahan dalam proses login.");
        }
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.token = user.token;
        token.username = user.username;
      }
      return token;
    },

    session: async ({ session, token }) => {
      if (session?.user) {
        session.user.id = token.id;
        session.user.token = token.token;
        session.user.username = token.username;
      }
      return session;
    },
  },
};
