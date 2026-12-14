import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const role = (req.nextauth?.token as { role?: string } | null)?.role;

    if (req.nextUrl.pathname.startsWith("/admin") && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  },
  {
    pages: { signIn: "/login" },
  }
);

// Protects /admin/* and /dashboard/* at the routing layer so the page
// shell never renders for an unauthenticated or unauthorized user,
// instead of relying solely on the client-side useEffect redirect.
export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
