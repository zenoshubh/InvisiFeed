import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

/**
 * Edge middleware for fast authentication and profile-completion routing.
 * Reads the encrypted NextAuth JWT cookie directly without database queries.
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const isProduction = process.env.NODE_ENV === "production";
  const cookieName = isProduction
    ? "__Secure-next-auth.session-token"
    : "next-auth.session-token";

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    cookieName,
  });

  const isAuthPage =
    pathname === "/sign-in" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/verify");

  const isCompleteProfilePage = pathname === "/complete-profile";
  const isUserRoute = pathname === "/user" || pathname.startsWith("/user/");

  // Authenticated users visiting auth pages should go straight to their destination
  if (isAuthPage && token?.username) {
    const targetPath =
      token.isProfileCompleted === "pending"
        ? "/complete-profile"
        : `/user/${token.username}/generate`;
    return NextResponse.redirect(new URL(targetPath, request.url));
  }

  // Protect /complete-profile
  if (isCompleteProfilePage) {
    if (!token?.username) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
    if (
      token.isProfileCompleted === "completed" ||
      token.isProfileCompleted === "skipped"
    ) {
      return NextResponse.redirect(
        new URL(`/user/${token.username}/generate`, request.url)
      );
    }
    return NextResponse.next();
  }

  // Protect /user/[username]/* routes
  if (isUserRoute) {
    if (!token?.username) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    // Redirect new users with pending profiles directly before rendering business layout
    if (token.isProfileCompleted === "pending") {
      return NextResponse.redirect(new URL("/complete-profile", request.url));
    }

    // Ensure the URL username matches the authenticated user (and /user redirects to their page)
    const segments = pathname.split("/");
    const routeUsername = segments[2];
    if (!routeUsername || routeUsername !== token.username) {
      return NextResponse.redirect(
        new URL(`/user/${token.username}/generate`, request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/sign-in",
    "/register",
    "/forgot-password",
    "/verify/:path*",
    "/complete-profile",
    "/user",
    "/user/:path*",
  ],
};
