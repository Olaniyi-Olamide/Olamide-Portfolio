/**
 * GET /api/spotify/callback
 *
 * Handles the Spotify OAuth redirect after the user approves the app.
 *
 * Protection model:
 *  - The login route stores "state|hmac" in the spotify_oauth_state cookie,
 *    where hmac is HMAC-SHA256(SPOTIFY_ADMIN_SECRET, state).
 *  - This route re-derives the hmac and compares it in constant time before
 *    doing anything else. Any request that didn't come through a legitimately
 *    protected /api/spotify/login call will fail this check and get a 404.
 *  - The refresh token is shown only in the HTML response so the owner can
 *    copy it. It is never returned as JSON or included in a URL.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForTokens, SpotifyAuthError } from '@/src/lib/spotify/auth';

export const dynamic = 'force-dynamic';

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

/** Constant-time hex string comparison */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = request.nextUrl;

  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  // --- Verify the cookie was set by a legitimate /login call ---
  const adminSecret = process.env.SPOTIFY_ADMIN_SECRET;
  const cookieValue = request.cookies.get('spotify_oauth_state')?.value ?? '';

  // Cookie format: "<state>|<hmac>"
  const pipeIndex = cookieValue.lastIndexOf('|');
  const cookieState = pipeIndex !== -1 ? cookieValue.slice(0, pipeIndex) : '';
  const cookieMac = pipeIndex !== -1 ? cookieValue.slice(pipeIndex + 1) : '';

  // No secret configured, missing cookie, or malformed cookie → 404
  if (!adminSecret || !cookieState || !cookieMac) {
    console.warn('[Spotify callback] Missing admin secret or malformed state cookie');
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Re-derive the expected hmac and compare in constant time
  const expectedMac = await hmacHex(adminSecret, cookieState);
  if (!safeEqual(cookieMac, expectedMac)) {
    console.warn('[Spotify callback] HMAC verification failed — unauthorized callback attempt');
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // --- CSRF: state from Spotify must match state from cookie ---
  if (!state || state !== cookieState) {
    console.warn('[Spotify callback] OAuth state mismatch — possible CSRF attempt');
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // --- User declined authorization ---
  if (error) {
    return htmlResponse(
      'Authorization Declined',
      `<p>Spotify authorization was declined: <code>${escapeHtml(error)}</code></p>`
    );
  }

  if (!code) {
    return htmlResponse(
      'Authorization Failed',
      '<p>No authorization code received from Spotify.</p>',
      400
    );
  }

  // --- Exchange code for tokens ---
  let refreshToken: string;

  try {
    refreshToken = await exchangeCodeForTokens(code);
  } catch (err) {
    console.error('[Spotify callback] Token exchange failed:', err);
    const message =
      err instanceof SpotifyAuthError
        ? escapeHtml(err.message)
        : 'An unexpected error occurred during token exchange.';
    return htmlResponse('Authorization Failed', `<p>${message}</p>`, 500);
  }

  // Clear the state cookie
  const response = htmlResponse(
    'Spotify Authorized ✓',
    `<p style="color:#2d8a4e;font-weight:600">Authorization successful!</p>
     <p>Copy the refresh token below and add it to your environment variables as
     <code>SPOTIFY_REFRESH_TOKEN</code>. Keep this value secret.</p>
     <div style="background:#f5f5f5;border:1px solid #ddd;border-radius:6px;padding:14px 16px;margin:16px 0;word-break:break-all;font-family:monospace;font-size:14px;">${escapeHtml(refreshToken)}</div>
     <p><strong>What to do next:</strong></p>
     <ol>
       <li>Copy the token above.</li>
       <li>Add it to your <code>.env.local</code> as <code>SPOTIFY_REFRESH_TOKEN="..."</code></li>
       <li>Add it to your Vercel environment variables.</li>
       <li>Restart the dev server or redeploy.</li>
     </ol>
     <p>You will not see this token again. Treat it like a password.</p>`
  );

  response.cookies.delete('spotify_oauth_state');
  return response;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function htmlResponse(title: string, body: string, status = 200): NextResponse {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #f8f3ea;
      color: #302016;
      max-width: 680px;
      margin: 60px auto;
      padding: 0 24px;
      line-height: 1.65;
    }
    h1 { font-size: 1.5rem; margin-bottom: 1rem; }
    code {
      background: #efe5d7;
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 0.9em;
    }
    a { color: #795033; }
    ol { padding-left: 1.25rem; }
    li { margin-bottom: 0.5rem; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  ${body}
</body>
</html>`;

  return new NextResponse(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
