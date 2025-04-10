import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "./db";
import { AdapterUser } from "next-auth/adapters";
import { comparePassword } from "./helpers/bcrypt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

interface CustomUser extends AdapterUser {
  role: string;
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({
          where: { email: credentials?.email },
        });

        if (!user) {
          throw new Error("User not found with this email.");
        }

        const isPasswordValid =
          credentials?.password &&
          (await comparePassword(credentials.password, user.password));
        if (!isPasswordValid) {
          throw new Error("Incorrect password.");
        }

        return null;
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
          include: { accounts: true },
        });

        if (
          existingUser &&
          !existingUser.accounts?.find((a) => a.provider === "google")
        ) {
          await prisma.account.create({
            data: {
              userId: existingUser.id,
              type: account.type,
              provider: account.provider,
              providerAccountId: account.providerAccountId,
              access_token: account.access_token,
              token_type: account.token_type,
            },
          });
        }
      }
      return true;
    },
    async session({ session, user }) {
      const customUser = user as CustomUser;
      if (session.user) {
        session.user.id = customUser.id;
        session.user.role = customUser.role;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      console.log("url", url);
      return baseUrl;
    },
    async jwt({ token, user }) {
      const customUser = user as CustomUser;
      if (user) {
        token.id = customUser.id;
        token.role = customUser.role;
      }
      return token;
    },
  },
  pages: { signIn: "/" },
};
