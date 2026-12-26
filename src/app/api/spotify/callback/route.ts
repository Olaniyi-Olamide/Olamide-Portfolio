/**
 * GET /api/spotify/callback
 *
 * Handles the Spotify OAuth redirect after the user approves the app.
 *
 * Steps:
 *  1. Validate the OAuth state parameter against the cookie (CSRF protection).
 *  2. Exchange the authorization code for access + refresh tokens.
 *  3. Display the refresh token to the owner so they can store it in env vars.
 *
 * Security:
 *  - The refresh token is shown only once in the HTML response so the owner
 *    can copy it.  It is never returned as JSON or in a URL.
 *  - The state cookie is cleared after validation.
 *  - Visitors are never sent to this URL.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForTokens, SpotifyAuthError } from '@/src/lib/spotify/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = request.nextUrl;

  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  // --- User declined authorization ---
  if (error) {
    return htmlResponse(
      'Authorization Declined',
      `<p>Spotify authorization was declined or failed: <code>${escapeHtml(error)}</code></p>
       <p>Return to <a href="/api/spotify/login">the authorization page</a> to try again.</p>`
    );
  }

  // --- CSRF state validation ---
  const storedState = request.cookies.get('spotify_oauth_state')?.value;

  if (!state || !storedState || state !== storedState) {
    console.warn('[Spotify callback] OAuth state mismatch — possible CSRF attempt');
    // Return 404 rather than a descriptive error — don't confirm the route exists
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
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
       <li>Add it to your <code>.env.local</code> file as <code>SPOTIFY_REFRESH_TOKEN="..."</code></li>
       <li>Add it to your production environment variables (e.g. Vercel dashboard).</li>
       <li>Restart your development server.</li>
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
