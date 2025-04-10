import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "./db";
import { AdapterUser } from "next-auth/adapters";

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
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
          include: { accounts: true },
        });

        // Nếu đã tồn tại user, nhưng chưa có account google → tự động tạo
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
      return baseUrl; // redirect về trang chính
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
