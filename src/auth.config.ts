import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe Auth.js config (no database / Node-only imports).
 * Shared by middleware and the full Node config in auth.ts.
 */
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 }, // 8-hour admin sessions
  trustHost: true,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAuthRoute =
        nextUrl.pathname.startsWith("/login") ||
        nextUrl.pathname.startsWith("/enroll");
      const isPublicAsset = nextUrl.pathname.startsWith("/_next");

      if (isPublicAsset) return true;
      if (isAuthRoute) {
        // Logged-in admins shouldn't sit on the login page.
        if (isLoggedIn && nextUrl.pathname.startsWith("/login")) {
          return Response.redirect(new URL("/dashboard", nextUrl));
        }
        return true;
      }
      // Everything else requires a session.
      return isLoggedIn;
    },
  },
  providers: [], // defined in auth.ts (Node runtime)
} satisfies NextAuthConfig;
