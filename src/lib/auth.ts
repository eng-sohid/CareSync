import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "./mongodb";

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "patient", input: true },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // কেউ যেন নিজে থেকে admin হতে না পারে
        before: async (user) => ({
          data: {
            ...user,
            role: user.role === "operator" ? "operator" : "patient",
          },
        }),
      },
    },
  },
  // password-এ বড় ও ছোট হাতের অক্ষর আছে কিনা
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const p: string = ctx.body?.password ?? "";
      if (!/[a-z]/.test(p) || !/[A-Z]/.test(p)) {
        throw new APIError("BAD_REQUEST", {
          message: "Password-এ অন্তত একটা বড় ও একটা ছোট হাতের অক্ষর লাগবে",
        });
      }
    }),
  },
  plugins: [jwt()],
});
