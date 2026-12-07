import { isAllowedRequestOrigin } from '@/shared/http/request-origin';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Security middleware for Rawous website.
 * Validates browser origins for mutating API requests. Security headers live in next.config.ts.
 */

const ALLOWED_ORIGINS = new Set([
  'https://rawous.com',
  'https://www.rawous.com',
  // Add localhost for development
  ...(process.env.NODE_ENV === 'development'
    ? ['http://localhost:3002', 'http://127.0.0.1:3002']
    : []),
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. CSRF Origin Validation for mutating API requests
  if (pathname.startsWith('/api/') && request.method !== 'GET' && request.method !== 'HEAD') {
    const origin = request.headers.get('origin');
    const referer = request.headers.get('referer');

    if (process.env.NODE_ENV === 'production' && !isAllowedRequestOrigin(origin, referer, ALLOWED_ORIGINS)) {
      return NextResponse.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all API routes and pages, skip static files and _next internals
    '/((?!_next/static|_next/image|favicon.ico|assets/).*)',
  ],
};
