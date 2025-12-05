import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    // If no secret is configured, allow all routes (for development)
    console.warn('NEXTAUTH_SECRET not defined. Skipping authentication checks.');
    return NextResponse.next();
  }

  const token = await getToken({ req: request, secret });
  const { pathname } = request.nextUrl;

  // Public routes
  const publicRoutes = ['/', '/history', '/principal', '/teachers', '/staff', '/events', '/admission', '/auth'];
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Protected routes
  if (!token) {
    const signInUrl = new URL('/auth/signin', request.url);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Admin routes
  if (pathname.startsWith('/admin')) {
    if (token.role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // Teacher routes
  if (pathname.startsWith('/teacher')) {
    if (token.role !== 'teacher' && token.role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // Student routes
  if (pathname.startsWith('/student')) {
    if (token.role !== 'student' && token.role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/teacher/:path*',
    '/student/:path*',
    '/classes/:path*',
  ],
};

