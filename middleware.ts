import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Define the path that needs protection
  if (request.nextUrl.pathname.startsWith('/admin') && request.nextUrl.pathname !== '/admin/login') {
    // Check if the user is authenticated by looking at cookies
    const token = request.cookies.get('admin_token');
    const isAuthenticated = token?.value === 'authenticated';
    
    if (!isAuthenticated) {
      // Redirect to login page if not authenticated
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

// Apply middleware to specific paths
export const config = {
  matcher: ['/admin/:path*', '/admin'],
};