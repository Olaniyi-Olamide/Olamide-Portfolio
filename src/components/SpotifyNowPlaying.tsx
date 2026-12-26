'use client';

/**
 * SpotifyNowPlaying
 *
 * Displays the portfolio owner's current or most recent Spotify track.
 * Polling interval: 45 seconds (stays well within Spotify's rate limits).
 * Progress is interpolated locally between refreshes — not polled every second.
 *
 * Visual design:
 *  - Matches the cream/chocolate editorial palette.
 *  - Spotify green is used sparingly: icon, live dot, equalizer bars.
 *  - Framer Motion for entry, state transitions and equalizer animation.
 *  - Respects prefers-reduced-motion via MotionConfig in the parent.
 */

import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { EASE_SETTLE } from '../lib/motion';
import type { NowPlayingResponse, NowPlayingTrack } from '../lib/spotify/types';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const POLL_INTERVAL_MS = 45_000;
const PROGRESS_TICK_MS = 1_000;

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/** Animated Spotify-green equalizer — shown only when a track is playing */
function Equalizer() {
  return (
    <span
      className="inline-flex items-end gap-[2.5px]"
      aria-hidden="true"
      title="Currently playing"
    >
      {[0.6, 1, 0.75].map((relativeHeight, i) => (
        <motion.span
          key={i}
          className="block w-[3px] rounded-full bg-[#1DB954]"
          style={{ height: `${relativeHeight * 10}px` }}
          animate={{
            scaleY: [1, 0.4 + relativeHeight * 0.6, 1],
          }}
          transition={{
            duration: 0.8 + i * 0.15,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: i * 0.12,
          }}
        />
      ))}
    </span>
  );
}

/** Spotify wordmark / icon SVG (official shape, Spotify green) */
function SpotifyIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 168 168"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="84" cy="84" r="84" fill="#1DB954" />
      <path
        d="M120.3 118.9c-1.5 2.5-4.7 3.3-7.2 1.8-19.7-12-44.5-14.7-73.7-8-2.8.6-5.6-1.1-6.2-3.9-.6-2.8 1.1-5.6 3.9-6.2 32-7.3 59.5-4.2 81.5 9.1 2.5 1.6 3.3 4.7 1.7 7.2zm10.1-22.5c-2 3.1-6 4.1-9.1 2.1-22.6-13.9-57-17.9-83.6-9.8-3.5 1-7.1-1-8.1-4.4-1-3.4 1-7.1 4.4-8.1 30.5-9.3 68.4-4.8 94.3 11.1 3.1 1.9 4.1 6 2.1 9.1zm.9-23.4c-27.1-16.1-71.8-17.6-97.7-9.7-4.1 1.3-8.5-1-9.8-5.2-1.3-4.1 1-8.5 5.2-9.8 29.7-9 79-7.3 110.1 11.2 3.7 2.2 4.9 7 2.7 10.7-2.2 3.7-7 4.9-10.5 2.8z"
        fill="white"
      />
    </svg>
  );
}

/** Skeleton shown during the initial load */
function SkeletonLoader() {
  return (
    <div className="animate-pulse" aria-label="Loading Spotify activity" role="status">
      <div className="flex items-start gap-4">
        {/* Album art placeholder */}
        <div className="h-16 w-16 shrink-0 rounded-md bg-[#E5D7C6] sm:h-[72px] sm:w-[72px]" />
        <div className="flex-1 space-y-2.5 pt-1">
          <div className="h-3 w-3/4 rounded bg-[#E5D7C6]" />
          <div className="h-3 w-1/2 rounded bg-[#E5D7C6]" />
          <div className="h-3 w-2/5 rounded bg-[#E5D7C6]" />
        </div>
      </div>
      <div className="mt-4 h-1.5 w-full rounded-full bg-[#E5D7C6]" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

/** Format milliseconds to M:SS */
function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/** Time since a played_at ISO timestamp, e.g. "3 min ago" */
function timeAgo(isoTimestamp: string): string {
  const diffMs = Date.now() - new Date(isoTimestamp).getTime();
  const diffMinutes = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays >= 1) return diffDays === 1 ? 'yesterday' : `${diffDays} days ago`;
  if (diffHours >= 1) return diffHours === 1 ? '1 hr ago' : `${diffHours} hrs ago`;
  if (diffMinutes >= 1) return diffMinutes === 1 ? '1 min ago' : `${diffMinutes} min ago`;
  return 'just now';
}

// ---------------------------------------------------------------------------
// Track display
// ---------------------------------------------------------------------------

interface TrackCardProps {
  track: NowPlayingTrack;
  status: 'playing' | 'recently_played';
  interpolatedProgressMs: number;
}

function TrackCard({ track, status, interpolatedProgressMs }: TrackCardProps) {
  const isPlaying = status === 'playing';
  const progressPct = track.durationMs > 0
    ? Math.min((interpolatedProgressMs / track.durationMs) * 100, 100)
    : 0;

  return (
    <motion.div
      key={track.id}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease: EASE_SETTLE }}
      className="flex flex-col gap-4"
    >
      {/* Track row */}
      <div className="flex items-start gap-4">
        {/* Album artwork */}
        <a
          href={track.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open "${track.title}" on Spotify`}
          className="group shrink-0"
        >
          {track.albumArt ? (
            <motion.img
              src={track.albumArt}
              alt={`${track.album} album art`}
              width={72}
              height={72}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE_SETTLE }}
              className="h-16 w-16 rounded-md object-cover shadow-sm transition-opacity duration-200 group-hover:opacity-80 sm:h-[72px] sm:w-[72px]"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-md bg-[#E5D7C6] sm:h-[72px] sm:w-[72px]">
              <SpotifyIcon className="h-6 w-6 opacity-50" />
            </div>
          )}
        </a>

        {/* Track metadata */}
        <div className="min-w-0 flex-1">
          <a
            href={track.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            aria-label={`"${track.title}" by ${track.artists.join(', ')} on Spotify`}
          >
            <p
              className="truncate text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-[#302016] transition-colors duration-200 group-hover:text-[#795033]"
              title={track.title}
            >
              {track.title}
            </p>
          </a>

          <p
            className="mt-0.5 truncate text-[13px] text-[#665448]"
            title={track.artists.join(', ')}
          >
            {track.artists.join(', ')}
          </p>

          <p
            className="mt-0.5 truncate text-[12.5px] text-[#B58A62]"
            title={track.album}
          >
            {track.album}
          </p>

          {/* Status badge */}
          <div className="mt-2 flex items-center gap-2">
            {isPlaying ? (
              <>
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#1DB954]"
                  aria-hidden="true"
                />
                <span className="text-[11.5px] font-medium tracking-[0.04em] text-[#665448]">
                  Now playing
                </span>
                <Equalizer />
              </>
            ) : (
              <>
                <span className="text-[11.5px] font-medium tracking-[0.04em] text-[#B58A62]">
                  Last played
                  {track.playedAt ? ` · ${timeAgo(track.playedAt)}` : ''}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Progress bar — only when playing */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="space-y-1.5"
          aria-label={`Playback progress: ${formatDuration(interpolatedProgressMs)} of ${formatDuration(track.durationMs)}`}
          role="progressbar"
          aria-valuenow={Math.round(progressPct)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-[#E5D7C6]">
            <motion.div
              className="h-full rounded-full bg-[#795033]"
              style={{ width: `${progressPct}%` }}
              transition={{ duration: 0.8, ease: 'linear' }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-[#B58A62] tabular-nums">
            <span>{formatDuration(interpolatedProgressMs)}</span>
            <span>{formatDuration(track.durationMs)}</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function SpotifyNowPlaying() {
  const [data, setData] = useState<NowPlayingResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Interpolated progress (ms) — updated every second when playing
  const [interpolatedProgress, setInterpolatedProgress] = useState(0);

  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastFetchTimeRef = useRef<number>(0);

  // ---------------------------------------------------------------------------
  // Fetch now-playing data
  // ---------------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    // Prevent overlapping requests
    if (Date.now() - lastFetchTimeRef.current < 5_000) return;
    lastFetchTimeRef.current = Date.now();

    try {
      const res = await fetch('/api/spotify/now-playing', { cache: 'no-store' });

      if (!res.ok) {
        // Treat server errors as a temporary offline state rather than hard error
        setData({ status: 'offline', updatedAt: new Date().toISOString() });
        setError(false);
        return;
      }

      const json = (await res.json()) as NowPlayingResponse;
      setData(json);
      setError(false);

      // Seed interpolated progress from the server response
      if (json.status === 'playing') {
        setInterpolatedProgress(json.track.progressMs ?? 0);
      }
    } catch {
      // Network failure — don't surface technical errors to visitors
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // ---------------------------------------------------------------------------
  // Polling
  // ---------------------------------------------------------------------------

  const scheduleNextPoll = useCallback(() => {
    if (pollTimerRef.current) clearTimeout(pollTimerRef.current);

    pollTimerRef.current = setTimeout(() => {
      fetchData().then(scheduleNextPoll);
    }, POLL_INTERVAL_MS);
  }, [fetchData]);

  useEffect(() => {
    // Initial fetch
    fetchData().then(scheduleNextPoll);

    // Pause polling when the tab is hidden; resume on visibility
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
      } else {
        fetchData().then(scheduleNextPoll);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    };
  }, [fetchData, scheduleNextPoll]);

  // ---------------------------------------------------------------------------
  // Local progress interpolation
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);

    if (data?.status !== 'playing') return;

    progressTimerRef.current = setInterval(() => {
      setInterpolatedProgress((prev) => {
        const next = prev + PROGRESS_TICK_MS;
        return data.status === 'playing'
          ? Math.min(next, data.track.durationMs)
          : prev;
      });
    }, PROGRESS_TICK_MS);

    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [data]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="rounded-xl border border-[#E5D7C6] bg-[#FFFFFF] p-5 sm:p-6">
      {/* Header */}
      <div className="mb-5 flex items-center gap-2.5">
        <SpotifyIcon className="h-5 w-5 shrink-0" />
        <span className="text-[12.5px] font-medium tracking-[0.03em] text-[#665448]">
          A little something I&rsquo;m listening to
        </span>

        {/* Live indicator dot — only when actively playing */}
        {data?.status === 'playing' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="ml-auto flex items-center gap-1.5"
            aria-label="Currently playing"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1DB954] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1DB954]" />
            </span>
            <span className="text-[11px] font-medium text-[#1DB954] tracking-[0.04em]">
              LIVE
            </span>
          </motion.span>
        )}
      </div>

      {/* Body */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <SkeletonLoader />
          </motion.div>
        ) : error ? (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="py-2 text-center text-[13px] text-[#B58A62]"
          >
            Spotify is temporarily unavailable.
          </motion.div>
        ) : data?.status === 'offline' ? (
          <motion.div
            key="offline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="py-2 text-center text-[13px] text-[#B58A62]"
          >
            Nothing playing right now.
          </motion.div>
        ) : data?.status === 'playing' || data?.status === 'recently_played' ? (
          <TrackCard
            key={data.track.id}
            track={data.track}
            status={data.status}
            interpolatedProgressMs={
              data.status === 'playing' ? interpolatedProgress : 0
            }
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
