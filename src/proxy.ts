import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;

  const isAuthRoute = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/register');
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/donor') || request.nextUrl.pathname.startsWith('/hospital-dashboard');

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Optionally: Redirect logged in users away from login/register pages
  if (isAuthRoute && token) {
    // We could decode JWT here to know whether to go to /donor or /hospital-dashboard,
    // but a simple redirect to /donor is a sensible default. 
    return NextResponse.redirect(new URL('/donor', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/donor/:path*',
    '/hospital-dashboard/:path*',
    '/login',
    '/register'
  ],
};
