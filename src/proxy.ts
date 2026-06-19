import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Edge-safe: uses only the DB-free config. Route protection lives in the
// `authorized` callback in auth.config.ts.
export default NextAuth(authConfig).auth;

export const config = {
  // Protect everything except Next internals, the auth API, and static files.
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"],
};
