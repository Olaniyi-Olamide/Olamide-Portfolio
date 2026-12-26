/**
 * GET /api/spotify/login?secret=YOUR_ADMIN_SECRET
 *
 * Initiates the Spotify Authorization Code flow.
 * Generates a CSRF state token, stores it in a secure HttpOnly cookie,
 * then redirects the browser to Spotify's authorization page.
 *
 * Protected by a secret query parameter so only the portfolio owner can
 * trigger the OAuth flow. Set SPOTIFY_ADMIN_SECRET in your environment
 * variables and pass it as ?secret=... when visiting this route.
 *
 * Returns 401 for any request that omits or supplies the wrong secret.
 * The check uses a constant-time comparison to prevent timing attacks.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { buildAuthorizationUrl, generateOAuthState } from '@/src/lib/spotify/auth';

export const dynamic = 'force-dynamic';

/** Constant-time string comparison — prevents timing-based secret enumeration */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  // --- Auth gate ---
  const adminSecret = process.env.SPOTIFY_ADMIN_SECRET;

  if (!adminSecret) {
    console.error('[Spotify login] SPOTIFY_ADMIN_SECRET is not set');
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const providedSecret = request.nextUrl.searchParams.get('secret') ?? '';

  if (!safeEqual(providedSecret, adminSecret)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  try {
    const state = generateOAuthState();
    const authUrl = buildAuthorizationUrl(state);

    const response = NextResponse.redirect(authUrl);

    // Store the state in a secure HttpOnly SameSite cookie for CSRF validation
    response.cookies.set('spotify_oauth_state', state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 10, // 10 minutes — enough time to complete the OAuth flow
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('[Spotify login] Failed to initiate OAuth flow:', error);
    return NextResponse.json(
      { error: 'Failed to initiate Spotify authorization' },
      { status: 500 }
    );
  }
}
