import { auth } from "@/auth";

export default auth((req) => {
  if (
    req.nextUrl.pathname.startsWith("/admin") &&
    !req.auth
  ) {
    return Response.redirect(
      new URL("/login", req.nextUrl)
    );
  }
});

export const config = {
  matcher: ["/admin/:path*"],
};