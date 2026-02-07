import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/model/user.model";
import NextAuth from "next-auth";

import error from "next/error";
import bcrypt from "bcryptjs";
import { Session } from "inspector/promises";
import connectDB from "@/lif/db";
import Google from "next-auth/providers/google";
import email from "next-auth/providers/email";


const authOptions: NextAuthOptions = {
  // Configure one or more authentication providers
  providers: [
    // ...add more providers here

    CredentialsProvider({

      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "Enter your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },
      async authorize(credentials, req) {
        let email = credentials?.email;
        let password = credentials?.password;
        if (!email || !password) {
          throw new Error("Email or  password are not found");
        }
        // for username acces from db
        await connectDB();
        // all information of user from db
        let user = await User.findOne({ email });
        if (!user) {
          throw new Error("Invalid email or password");
        }
        let isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          throw new Error("Invalid email or password");
        }
        return {
          id: user._id,
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }), //credential

    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    //token ke ander user ki details adaal de
    async signIn({ account, user }) {
      if (account?.provider === "google") {
        await connectDB();
        try {
          let existingUser = await User.findOne({ email: user.email });
          if (!existingUser) {
            existingUser = await User.create({
              name: user.name,
              email: user?.email,
              password: "google_login_placeholder",
            });
          }
          user.id = existingUser._id as string;
          return true;
        } catch (err) {
          console.error("Error in google signin", err);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.image = user.image;
      }
      return token;
    },


    // token ko seesion ke nadeer daalna hai 
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.image = token.image as string;
      }
      return session;
    },

  },

  session: {

    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days token expire
  },
  pages: {
    signIn: "/login",
    error: "/auth/signin",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
export default authOptions;
