/**
 * Spotify Web API — type definitions
 *
 * Only the fields this integration actually reads are typed.
 * Raw API shapes are prefixed with `Spotify`; normalised shapes used by the
 * frontend are plain (e.g. `NowPlayingResponse`).
 */

// ---------------------------------------------------------------------------
// Raw Spotify API shapes
// ---------------------------------------------------------------------------

export interface SpotifyImage {
  url: string;
  width: number | null;
  height: number | null;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  external_urls: { spotify: string };
}

export interface SpotifyAlbum {
  id: string;
  name: string;
  images: SpotifyImage[];
  external_urls: { spotify: string };
}

export interface SpotifyTrackItem {
  id: string;
  name: string;
  duration_ms: number;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  external_urls: { spotify: string };
  type: string; // "track" | "episode" | …
}

/** Shape returned by GET /v1/me/player/currently-playing */
export interface SpotifyCurrentlyPlayingResponse {
  is_playing: boolean;
  progress_ms: number | null;
  item: SpotifyTrackItem | null;
  currently_playing_type: string; // "track" | "episode" | "ad" | "unknown"
}

export interface SpotifyRecentlyPlayedItem {
  track: SpotifyTrackItem;
  played_at: string; // ISO 8601
}

/** Shape returned by GET /v1/me/player/recently-played */
export interface SpotifyRecentlyPlayedResponse {
  items: SpotifyRecentlyPlayedItem[];
}

/** Shape returned by the Spotify token endpoint */
export interface SpotifyTokenResponse {
  access_token: string;
  token_type: string;
  scope: string;
  expires_in: number;
  refresh_token?: string; // may be absent on refresh; keep the previous one
}

// ---------------------------------------------------------------------------
// Normalised shapes returned by /api/spotify/now-playing
// ---------------------------------------------------------------------------

export interface NowPlayingTrack {
  id: string;
  title: string;
  artists: string[];
  album: string;
  albumArt: string | null;
  spotifyUrl: string;
  durationMs: number;
  progressMs?: number; // present when status === "playing"
  playedAt?: string;   // present when status === "recently_played"
}

export type NowPlayingStatus = 'playing' | 'recently_played' | 'offline';

export type NowPlayingResponse =
  | { status: 'playing'; track: NowPlayingTrack; updatedAt: string }
  | { status: 'recently_played'; track: NowPlayingTrack; updatedAt: string }
  | { status: 'offline'; updatedAt: string };
