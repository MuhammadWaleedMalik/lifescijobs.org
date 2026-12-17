import { NextResponse, type NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  const { pathname } = req.nextUrl;

  const payload = token ? verifyToken(token) : null;
  const role = payload && typeof payload === 'object' ? payload.role : null;
  const decoded = role === 'Admin' || role === 'Employer' || role === 'JobSeeker' ? { role } : null;

  // Protect dashboard routes
  if (pathname.startsWith('/dashboard')) {
    if (!decoded) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    // Role-based route protection
    const role = decoded.role;
    if (pathname.startsWith('/dashboard/admin') && role !== 'Admin') {
      return NextResponse.redirect(new URL('/dashboard/' + role.toLowerCase(), req.url));
    }
    if (pathname.startsWith('/dashboard/employer') && role !== 'Employer' && role !== 'Admin') {
      const path = role === 'JobSeeker' ? 'seeker' : role.toLowerCase();
      return NextResponse.redirect(new URL('/dashboard/' + path, req.url));
    }
    if (pathname.startsWith('/dashboard/seeker') && role !== 'JobSeeker' && role !== 'Admin') {
      const path = role.toLowerCase();
      return NextResponse.redirect(new URL('/dashboard/' + path, req.url));
    }
  }

  // Redirect logged-in users away from auth pages
  if ((pathname === '/login' || pathname === '/signup') && decoded) {
     const path = decoded.role === 'JobSeeker' ? 'seeker' : decoded.role.toLowerCase();
     return NextResponse.redirect(new URL('/dashboard/' + path, req.url));
  }

  return NextResponse.next();
}

export const config = {
  runtime: 'nodejs',
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
