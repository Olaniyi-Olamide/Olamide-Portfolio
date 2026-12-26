/**
 * Spotify Web API service — server-side only.
 *
 * Implements:
 *  - GET /v1/me/player/currently-playing
 *  - GET /v1/me/player/recently-played
 *  - Automatic 401 → token refresh → single retry
 *  - 429 rate-limit and quota handling (per Spotify docs)
 *  - Podcast episode filtering (only "track" items are returned)
 *  - Response normalisation to NowPlayingResponse
 */

import { getAccessToken, SpotifyAuthError } from './auth';
import type {
  NowPlayingResponse,
  NowPlayingTrack,
  SpotifyCurrentlyPlayingResponse,
  SpotifyImage,
  SpotifyRecentlyPlayedResponse,
  SpotifyTrackItem,
} from './types';

// ---------------------------------------------------------------------------
// Low-level fetch wrapper
// ---------------------------------------------------------------------------

class SpotifyApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly reason?: string
  ) {
    super(message);
    this.name = 'SpotifyApiError';
  }
}

/**
 * Fetches a Spotify endpoint with:
 *  - automatic Bearer token injection
 *  - single 401 retry after token refresh
 *  - 429 rate-limit: waits Retry-After then retries up to `maxRetries` times
 *  - 429 quota: throws immediately (retrying won't help)
 */
async function spotifyFetch(
  path: string,
  maxRetries = 3
): Promise<Response> {
  let token = await getAccessToken();

  const execute = async (): Promise<Response> => {
    return fetch(`https://api.spotify.com${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      // Next.js: opt out of the data cache for real-time data
      cache: 'no-store',
    });
  };

  let response = await execute();

  // Handle 401 — expired token; refresh and retry once
  if (response.status === 401) {
    token = await getAccessToken(); // triggers a refresh (cache is stale)
    response = await execute();
    if (response.status === 401) {
      throw new SpotifyAuthError(
        'Access token is invalid after refresh. Reauthorization required.',
        'ACCESS_TOKEN_INVALID'
      );
    }
  }

  // Handle 429 — rate limit or quota
  if (response.status === 429) {
    const retryAfterRaw = response.headers.get('Retry-After');
    const retryAfterSeconds = Number.isFinite(Number(retryAfterRaw))
      ? Number(retryAfterRaw)
      : null;

    const body = await response.json().catch(() => ({})) as Record<string, unknown>;
    const reason = (body as { error?: { reason?: string } }).error?.reason;

    if (reason === 'QUOTA_EXCEEDED') {
      // Cannot recover by retrying — stop immediately
      throw new SpotifyApiError('Spotify quota exceeded', 429, 'QUOTA_EXCEEDED');
    }

    // Rate limited — wait and retry
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      await sleep((retryAfterSeconds ?? 1) * 1000);
      response = await execute();
      if (response.status !== 429) break;
    }

    if (response.status === 429) {
      throw new SpotifyApiError('Spotify rate limit: retries exhausted', 429);
    }
  }

  return response;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ---------------------------------------------------------------------------
// Endpoint wrappers
// ---------------------------------------------------------------------------

/**
 * Returns the currently playing track, or null when:
 *  - Spotify returns 204 (nothing playing)
 *  - `is_playing` is false
 *  - The item is not a track (e.g. podcast episode)
 */
async function fetchCurrentlyPlaying(): Promise<{
  item: SpotifyTrackItem;
  progressMs: number;
} | null> {
  const response = await spotifyFetch('/v1/me/player/currently-playing');

  // 204 = active session but nothing playing
  if (response.status === 204) return null;

  if (!response.ok) {
    throw new SpotifyApiError(
      `currently-playing returned ${response.status}`,
      response.status
    );
  }

  const data = (await response.json()) as SpotifyCurrentlyPlayingResponse;

  // Not playing, or the item is a podcast episode / unknown type
  if (!data.is_playing) return null;
  if (!data.item) return null;
  if (data.item.type !== 'track') return null;

  return {
    item: data.item,
    progressMs: data.progress_ms ?? 0,
  };
}

/**
 * Returns the most recently played track, or null when no history is available.
 * Filters out podcast episodes.
 */
async function fetchRecentlyPlayed(): Promise<{
  item: SpotifyTrackItem;
  playedAt: string;
} | null> {
  const response = await spotifyFetch('/v1/me/player/recently-played?limit=1');

  if (!response.ok) {
    throw new SpotifyApiError(
      `recently-played returned ${response.status}`,
      response.status
    );
  }

  const data = (await response.json()) as SpotifyRecentlyPlayedResponse;
  const first = data.items?.[0];

  if (!first) return null;
  if (first.track.type !== 'track') return null;

  return {
    item: first.track,
    playedAt: first.played_at,
  };
}

// ---------------------------------------------------------------------------
// Normalisation helpers
// ---------------------------------------------------------------------------

function pickBestImage(images: SpotifyImage[]): string | null {
  if (!images || images.length === 0) return null;

  // Prefer an image around 300 px; fall back to the first
  const sorted = [...images].sort((a, b) => {
    const aDiff = Math.abs((a.width ?? 0) - 300);
    const bDiff = Math.abs((b.width ?? 0) - 300);
    return aDiff - bDiff;
  });

  return sorted[0].url ?? null;
}

function normaliseTrack(item: SpotifyTrackItem): Omit<NowPlayingTrack, 'progressMs' | 'playedAt'> {
  return {
    id: item.id,
    title: item.name,
    artists: item.artists.map((a) => a.name),
    album: item.album.name,
    albumArt: pickBestImage(item.album.images),
    spotifyUrl: item.external_urls.spotify,
    durationMs: item.duration_ms,
  };
}

// ---------------------------------------------------------------------------
// Main exported function
// ---------------------------------------------------------------------------

/**
 * Implements the listening-activity logic sequence:
 *
 * 1. Fetch currently playing.
 * 2. If a track is playing → return "playing" state.
 * 3. Otherwise fetch recently played.
 * 4. If a track exists → return "recently_played" state.
 * 5. If nothing at all → return "offline" state.
 */
export async function getNowPlaying(): Promise<NowPlayingResponse> {
  const updatedAt = new Date().toISOString();

  try {
    const playing = await fetchCurrentlyPlaying();

    if (playing) {
      return {
        status: 'playing',
        track: {
          ...normaliseTrack(playing.item),
          progressMs: playing.progressMs,
        },
        updatedAt,
      };
    }

    const recent = await fetchRecentlyPlayed();

    if (recent) {
      return {
        status: 'recently_played',
        track: {
          ...normaliseTrack(recent.item),
          playedAt: recent.playedAt,
        },
        updatedAt,
      };
    }

    return { status: 'offline', updatedAt };
  } catch (error) {
    // Re-throw auth errors so the route handler can respond appropriately
    if (error instanceof SpotifyAuthError) throw error;

    // Surface quota/rate errors to the route handler
    if (error instanceof SpotifyApiError) throw error;

    // Unknown errors — log and return offline rather than crashing
    console.error('[Spotify] Unexpected error in getNowPlaying:', error);
    return { status: 'offline', updatedAt };
  }
}
