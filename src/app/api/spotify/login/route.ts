/**
 * GET /api/spotify/login?secret=YOUR_ADMIN_SECRET
 *
 * Initiates the Spotify Authorization Code flow.
 * Generates a CSRF state token, stores it in a secure HttpOnly cookie,
 * then redirects the browser to Spotify's authorization page.
 *
 * Protected by SPOTIFY_ADMIN_SECRET. Only requests that supply the correct
 * ?secret= query parameter can start the flow. Everyone else gets 404.
 *
 * The cookie value is "state|hmac" where hmac is a SHA-256 signature of
 * the state string keyed with SPOTIFY_ADMIN_SECRET. The callback route
 * re-derives the hmac and compares it before touching any tokens, so the
 * callback is protected even though Spotify controls the redirect URL.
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

/** HMAC-SHA256 of `message` keyed with `secret`, returned as a hex string */
async function hmacHex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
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
    const mac = await hmacHex(adminSecret, state);

    // Cookie value: "<state>|<hmac>" — the callback splits on "|" to verify
    const cookieValue = `${state}|${mac}`;

    const authUrl = buildAuthorizationUrl(state);
    const response = NextResponse.redirect(authUrl);

    response.cookies.set('spotify_oauth_state', cookieValue, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 10, // 10 minutes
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
