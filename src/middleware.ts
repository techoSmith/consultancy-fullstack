import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "consultancy_session";

/**
 * First-line guard for the administration area.
 *
 * The middleware only checks that a session cookie is present — the session is
 * validated against the database in the admin layout and in every admin route
 * handler, so a forged cookie grants nothing.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/admin/login" || pathname === "/admin/login/") {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;

  if (!token) {
    const url = new URL("/admin/login", request.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
