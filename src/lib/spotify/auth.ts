/**
 * Spotify authentication utilities — server-side only.
 *
 * Token storage strategy
 * ----------------------
 * Access tokens are cached in a module-level object for their 1-hour lifetime.
 * This avoids a Spotify token-endpoint round-trip on every API request while
 * keeping credentials out of the browser.
 *
 * Refresh tokens are seeded from SPOTIFY_REFRESH_TOKEN at startup.  If Spotify
 * returns a new refresh token during a refresh cycle (it does so periodically),
 * the new value is kept in memory for the remainder of the process lifetime and
 * a console warning is emitted so the owner can update the env var.
 *
 * On serverless platforms (Vercel, Cloud Run) each function instance is
 * ephemeral, so the env var is the only durable store that doesn't require an
 * external database.  The 6-month refresh-token lifetime means reauthorization
 * is needed at most twice a year.
 *
 * Concurrency
 * -----------
 * A single in-flight refresh promise is reused across concurrent callers to
 * prevent multiple simultaneous token requests.
 */

import type { SpotifyTokenResponse } from './types';

// ---------------------------------------------------------------------------
// Config helpers
// ---------------------------------------------------------------------------

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getSpotifyClientId(): string {
  return requireEnv('SPOTIFY_CLIENT_ID');
}

export function getSpotifyClientSecret(): string {
  return requireEnv('SPOTIFY_CLIENT_SECRET');
}

export function getSpotifyRedirectUri(): string {
  return requireEnv('SPOTIFY_REDIRECT_URI');
}

// ---------------------------------------------------------------------------
// In-memory token cache
// ---------------------------------------------------------------------------

interface TokenCache {
  accessToken: string;
  expiresAt: number; // Date.now() ms
  refreshToken: string;
}

let tokenCache: TokenCache | null = null;

/** Active refresh promise — shared across concurrent callers */
let refreshInFlight: Promise<string> | null = null;

// ---------------------------------------------------------------------------
// Token refresh
// ---------------------------------------------------------------------------

/**
 * Returns a valid access token.
 * Refreshes automatically when the cached token is within 60 seconds of expiry.
 */
export async function getAccessToken(): Promise<string> {
  const now = Date.now();
  const bufferMs = 60_000; // refresh 60 s before expiry

  if (tokenCache && tokenCache.expiresAt - bufferMs > now) {
    return tokenCache.accessToken;
  }

  // Deduplicate concurrent refresh calls
  if (refreshInFlight) {
    return refreshInFlight;
  }

  refreshInFlight = performRefresh().finally(() => {
    refreshInFlight = null;
  });

  return refreshInFlight;
}

async function performRefresh(): Promise<string> {
  // Use cached refresh token when available; fall back to env var
  const refreshToken = tokenCache?.refreshToken ?? process.env.SPOTIFY_REFRESH_TOKEN;

  if (!refreshToken) {
    throw new Error(
      'No Spotify refresh token available. ' +
        'Complete the OAuth flow at /api/spotify/login to obtain one.'
    );
  }

  const clientId = getSpotifyClientId();
  const clientSecret = getSpotifyClientSecret();
  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as Record<string, unknown>;
    const errorCode = body.error as string | undefined;

    if (errorCode === 'invalid_grant') {
      // Refresh token expired or revoked — cannot recover without reauth
      tokenCache = null;
      throw new SpotifyAuthError(
        'Spotify refresh token is invalid or has expired. ' +
          'Visit /api/spotify/login to reauthorize.',
        'REFRESH_TOKEN_INVALID'
      );
    }

    throw new SpotifyAuthError(
      `Token refresh failed with status ${response.status}`,
      'REFRESH_FAILED'
    );
  }

  const data = (await response.json()) as SpotifyTokenResponse;

  const newRefreshToken = data.refresh_token ?? refreshToken;

  // Warn when Spotify rotates the refresh token so the owner can update the env var
  if (data.refresh_token && data.refresh_token !== refreshToken) {
    console.warn(
      '[Spotify] A new refresh token was issued. ' +
        'Update SPOTIFY_REFRESH_TOKEN in your environment variables to prevent ' +
        'reauthorization after a server restart.\n' +
        `New refresh token: ${data.refresh_token}`
    );
  }

  tokenCache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
    refreshToken: newRefreshToken,
  };

  return data.access_token;
}

// ---------------------------------------------------------------------------
// Initial token exchange (used by the callback route)
// ---------------------------------------------------------------------------

/**
 * Exchanges an authorization code for access + refresh tokens.
 * Populates the in-memory cache on success.
 * Returns the refresh token so the caller can display it to the owner.
 */
export async function exchangeCodeForTokens(code: string): Promise<string> {
  const clientId = getSpotifyClientId();
  const clientSecret = getSpotifyClientSecret();
  const redirectUri = getSpotifyRedirectUri();
  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as Record<string, unknown>;
    throw new SpotifyAuthError(
      `Code exchange failed: ${response.status} — ${JSON.stringify(body)}`,
      'CODE_EXCHANGE_FAILED'
    );
  }

  const data = (await response.json()) as SpotifyTokenResponse;

  if (!data.refresh_token) {
    throw new SpotifyAuthError(
      'Spotify did not return a refresh token. ' +
        'Ensure the user-read-currently-playing and user-read-recently-played scopes are requested.',
      'NO_REFRESH_TOKEN'
    );
  }

  tokenCache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
    refreshToken: data.refresh_token,
  };

  return data.refresh_token;
}

// ---------------------------------------------------------------------------
// OAuth state helpers (CSRF protection)
// ---------------------------------------------------------------------------

/** Generates a cryptographically random state string */
export function generateOAuthState(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Builds the Spotify authorization URL */
export function buildAuthorizationUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: getSpotifyClientId(),
    response_type: 'code',
    redirect_uri: getSpotifyRedirectUri(),
    state,
    scope: 'user-read-currently-playing user-read-recently-played',
  });

  return `https://accounts.spotify.com/authorize?${params.toString()}`;
}

// ---------------------------------------------------------------------------
// Custom error class
// ---------------------------------------------------------------------------

export class SpotifyAuthError extends Error {
  readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = 'SpotifyAuthError';
    this.code = code;
  }
}
