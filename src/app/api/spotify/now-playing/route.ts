/**
 * GET /api/spotify/now-playing
 *
 * Returns a normalised JSON response describing the current listening state.
 * Credentials are never included in the response.
 *
 * Response shapes:
 *
 *   { status: "playing",          track: NowPlayingTrack, updatedAt: string }
 *   { status: "recently_played",  track: NowPlayingTrack, updatedAt: string }
 *   { status: "offline",                                  updatedAt: string }
 *
 * Caching:
 *   Cache-Control is set to no-store so that each request fetches fresh data.
 *   Server-side result caching (60 s) is handled below using a module-level
 *   variable so that bursty client polling doesn't hammer the Spotify API.
 */

import { NextResponse } from 'next/server';
import { SpotifyAuthError } from '@/src/lib/spotify/auth';
import { getNowPlaying } from '@/src/lib/spotify/api';
import type { NowPlayingResponse } from '@/src/lib/spotify/types';

export const dynamic = 'force-dynamic';

// ---------------------------------------------------------------------------
// Server-side response cache (60 s TTL)
// ---------------------------------------------------------------------------

interface CacheEntry {
  data: NowPlayingResponse;
  expiresAt: number;
}

let responseCache: CacheEntry | null = null;
const CACHE_TTL_MS = 60_000;

function getCached(): NowPlayingResponse | null {
  if (responseCache && responseCache.expiresAt > Date.now()) {
    return responseCache.data;
  }
  return null;
}

function setCache(data: NowPlayingResponse): void {
  responseCache = { data, expiresAt: Date.now() + CACHE_TTL_MS };
}

// ---------------------------------------------------------------------------
// Route handler
// ---------------------------------------------------------------------------

export async function GET(): Promise<NextResponse> {
  // Serve cached response if still fresh
  const cached = getCached();
  if (cached) {
    return NextResponse.json(cached, {
      headers: {
        'Cache-Control': 'no-store',
        'X-Cache': 'HIT',
      },
    });
  }

  try {
    const data = await getNowPlaying();
    setCache(data);

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store',
        'X-Cache': 'MISS',
      },
    });
  } catch (error) {
    // Auth errors (expired/revoked refresh token) → 503, not 401
    // Visitors should never see an authentication prompt
    if (error instanceof SpotifyAuthError) {
      console.error('[Spotify now-playing] Auth error:', error.message);

      if (error.code === 'REFRESH_TOKEN_INVALID') {
        // Return offline state rather than an error that would surface to visitors
        const offlineResponse: NowPlayingResponse = {
          status: 'offline',
          updatedAt: new Date().toISOString(),
        };
        return NextResponse.json(offlineResponse, {
          headers: { 'Cache-Control': 'no-store' },
        });
      }

      return NextResponse.json(
        { status: 'offline', updatedAt: new Date().toISOString() },
        { status: 503, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // All other errors — log and return offline state to the client
    console.error('[Spotify now-playing] Unexpected error:', error);

    return NextResponse.json(
      { status: 'offline', updatedAt: new Date().toISOString() },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
