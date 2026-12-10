import { NextResponse, type NextRequest } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

export function proxy(request: NextRequest) {
  // vérifie seulement la PRÉSENCE du cookie, pas sa validité
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL('/connexion', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/compte/:path*', '/admin/:path*'],
};