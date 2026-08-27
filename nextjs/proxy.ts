// proxy.ts
import { auth } from "@/lib/auth";

export default auth((req) => {
  const isAuth = !!req.auth;
  const role = req.auth?.user?.role;

  const isAuthPage = 
    req.nextUrl.pathname.startsWith("/login") || 
    req.nextUrl.pathname.startsWith("/register") ||
    req.nextUrl.pathname.startsWith("/forgot-password") ||
    req.nextUrl.pathname.startsWith("/reset-password");

  const isProtectedRoute = req.nextUrl.pathname.startsWith("/dashboard");

  if (isAuthPage) {
    if (isAuth) {
      const callbackUrl = req.nextUrl.searchParams.get("callbackUrl");
      if (callbackUrl) {
        return Response.redirect(new URL(callbackUrl, req.nextUrl));
      }
      // Admin diarahkan ke dashboard, Customer diarahkan ke /user
      const redirectUrl = role === "ADMIN" ? "/dashboard" : "/user";
      return Response.redirect(new URL(redirectUrl, req.nextUrl));
    }
    return null;
  }

  // Proteksi rute dashboard
  if (isProtectedRoute) {
    if (!isAuth) {
      return Response.redirect(new URL("/login", req.nextUrl));
    }
    // Hanya ADMIN yang boleh masuk dashboard. Customer langsung dibuang ke /user
    if (role !== "ADMIN") {
      return Response.redirect(new URL("/user", req.nextUrl));
    }
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};