'use client';

/**
 * useSpotifyNowPlaying
 *
 * Shared hook for all Spotify UI surfaces (hero line, footer card).
 * Polling, progress interpolation and visibility-pause logic live here once
 * so multiple components can consume the same data without duplicate requests.
 *
 * Usage:
 *   const { data, loading, error, interpolatedProgress } = useSpotifyNowPlaying();
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { NowPlayingResponse } from '../lib/spotify/types';

const POLL_INTERVAL_MS = 45_000;
const PROGRESS_TICK_MS = 1_000;

export interface SpotifyState {
  data: NowPlayingResponse | null;
  loading: boolean;
  error: boolean;
  /** Locally interpolated playback position in ms — only meaningful when data.status === 'playing' */
  interpolatedProgress: number;
}

export function useSpotifyNowPlaying(): SpotifyState {
  const [data, setData] = useState<NowPlayingResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [interpolatedProgress, setInterpolatedProgress] = useState(0);

  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastFetchTimeRef = useRef<number>(0);

  // ---------------------------------------------------------------------------
  // Fetch
  // ---------------------------------------------------------------------------

  const fetchData = useCallback(async () => {
    if (Date.now() - lastFetchTimeRef.current < 5_000) return;
    lastFetchTimeRef.current = Date.now();

    try {
      const res = await fetch('/api/spotify/now-playing', { cache: 'no-store' });

      if (!res.ok) {
        setData({ status: 'offline', updatedAt: new Date().toISOString() });
        setError(false);
        return;
      }

      const json = (await res.json()) as NowPlayingResponse;
      setData(json);
      setError(false);

      if (json.status === 'playing') {
        setInterpolatedProgress(json.track.progressMs ?? 0);
      }
    } catch {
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
    fetchData().then(scheduleNextPoll);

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

  return { data, loading, error, interpolatedProgress };
}
