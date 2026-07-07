import { NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/login'];

/**
 * Edge middleware guarding all app routes.
 * Only checks for the *presence* of the auth token cookie (fast, no DB call).
 * Fine-grained role checks happen client-side in <ProtectedRoute> /
 * <RoleGuard>, since roles require the hydrated user object.
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('helpdesk_token')?.value;

  const isPublicPath = PUBLIC_PATHS.some((path) => pathname.startsWith(path));

  if (!token && !isPublicPath) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (token && pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - api routes (none in this app, but future-proofed)
     * - _next static/image assets
     * - favicon, public files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
