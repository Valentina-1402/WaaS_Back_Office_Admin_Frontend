import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });

  //   const { pathname } = request.nextUrl;

  //   // Public paths that don't require authentication
  //   const publicPaths = ["/login", "/register", "/forgot-password"];
  //   const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

  //   // Auth paths handling
  //   if (isPublicPath) {
  //     if (token && !token.exp) {
  //       // Redirect authenticated users away from auth pages
  //       return NextResponse.redirect(new URL("/dashboard", request.url));
  //     }
  //     return NextResponse.next();
  //   }

  //   // Check for token expiration
  //   if (token?.exp && typeof token.exp === 'number' && Date.now() >= token.exp * 1000) {
  //     // Token has expired, redirect to login
  //     const redirectUrl = new URL("/login", request.url);
  //     redirectUrl.searchParams.set("callbackUrl", pathname);
  //     return NextResponse.redirect(redirectUrl);
  //   }

  //   // Protected routes handling
  //   if (!token) {
  //     // Redirect unauthenticated users to login
  //     const redirectUrl = new URL("/login", request.url);
  //     redirectUrl.searchParams.set("callbackUrl", pathname);
  //     return NextResponse.redirect(redirectUrl);
  //   }

  //   // User type specific routing
  //   if (token.userType === "admin" && !pathname.startsWith("/a")) {
  //     return NextResponse.redirect(new URL(`/a${pathname}`, request.url));
  //   }
  //   if (token.userType === "user" && !pathname.startsWith("/u")) {
  //     return NextResponse.redirect(new URL(`/u${pathname}`, request.url));
  //   }

  //   return NextResponse.next();
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * 1. _next/static (static files)
     * 2. _next/image (image optimization files)
     * 3. favicon.ico (favicon file)
     * 4. public folder
     * 5. public files with extensions (.svg, .jpg, etc)
     */
    "/((?!_next/static|_next/image|favicon.ico|public/.*|.*\\..*$).*)",
  ],
};
