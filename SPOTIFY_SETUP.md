# Spotify Now Playing — Setup Guide

This guide walks you through connecting the Spotify Now Playing feature to your own Spotify account.

---

## How it works

A Next.js Route Handler (`/api/spotify/now-playing`) runs on the server, calls the Spotify Web API using your credentials, and returns a normalised JSON response. The `SpotifyNowPlaying` component in the footer polls this endpoint every 45 seconds and renders the current or most recent track. Your Spotify credentials never reach the browser.

---

## 1. Create a Spotify Developer application

1. Go to [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard) and sign in with your Spotify account.
2. Click **Create app**.
3. Fill in the form:
   - **App name:** e.g. `Olamide Portfolio`
   - **App description:** e.g. `Displays my Spotify listening activity on my portfolio`
   - **Redirect URI:** Add both of the following (you can add more later):
     - `http://localhost:3000/api/spotify/callback` (for local development)
     - `https://your-domain.com/api/spotify/callback` (replace with your real production URL)
   - Accept the Developer Terms of Service.
4. Click **Save**.

> **Important:** Your account needs Spotify Premium to use the Web API's currently-playing and recently-played endpoints.

---

## 2. Get your Client ID and Client Secret

1. After saving, you will be on the app overview page.
2. Copy the **Client ID** — you will need it shortly.
3. Click **View client secret** and copy the **Client Secret**. Keep this secret and never commit it.

---

## 3. Add your Spotify account as an authorised user

Because your app is on the **Personal tier** (up to 5 users), you must add your own Spotify account to the allowlist before it can authorize.

1. In the Spotify Dashboard, open your app and go to **User Management**.
2. Add your Spotify account's email address.

---

## 4. Configure local environment variables

Create a `.env.local` file in the project root (this file is already in `.gitignore`):

```env
SPOTIFY_CLIENT_ID="paste_your_client_id_here"
SPOTIFY_CLIENT_SECRET="paste_your_client_secret_here"
SPOTIFY_REDIRECT_URI="http://localhost:3000/api/spotify/callback"
SPOTIFY_REFRESH_TOKEN=""
```

Leave `SPOTIFY_REFRESH_TOKEN` empty for now — you will fill it in after the next step.

---

## 5. Authorize your Spotify account and obtain the refresh token

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and go to:
   ```
   http://localhost:3000/api/spotify/login
   ```
3. You will be redirected to Spotify's authorization page. Log in and click **Agree**.
4. Spotify redirects you back to the callback page, which displays your **refresh token**.
5. Copy the refresh token from the page.
6. Add it to `.env.local`:
   ```env
   SPOTIFY_REFRESH_TOKEN="paste_your_refresh_token_here"
   ```
7. Restart the development server (`Ctrl+C`, then `npm run dev`).

---

## 6. Test the integration locally

With the development server running:

1. Visit `http://localhost:3000`. Scroll to the footer — the Spotify component should appear.
2. Test the **currently playing** state: play a song in Spotify and reload the page (or wait up to 45 seconds).
3. Test the **recently played** state: pause Spotify — the component should switch to showing the last played track on the next poll.
4. Test the **offline state**: if the API returns no data, you should see "Nothing playing right now."

To test via the API directly:
```
http://localhost:3000/api/spotify/now-playing
```
Confirm that the JSON response does **not** contain any tokens, client IDs, or secrets.

---

## 7. Configure production environment variables

On **Vercel** (recommended):

1. Go to your project in the Vercel dashboard.
2. Navigate to **Settings → Environment Variables**.
3. Add the following variables one by one:

| Variable | Value |
|---|---|
| `SPOTIFY_CLIENT_ID` | Your Spotify Client ID |
| `SPOTIFY_CLIENT_SECRET` | Your Spotify Client Secret |
| `SPOTIFY_REDIRECT_URI` | `https://your-domain.com/api/spotify/callback` |
| `SPOTIFY_REFRESH_TOKEN` | The refresh token you obtained in step 5 |

4. Redeploy your project.
5. Visit your live site and verify the Spotify component appears in the footer.

---

## 8. Reauthorizing Spotify (refresh token expired or revoked)

Spotify refresh tokens expire after **6 months** from the initial authorization, or when you revoke the app's access in your Spotify account settings.

When this happens, the component will silently show "Nothing playing right now." (visitors never see an error). You will also see a warning in your server logs:

```
[Spotify] Auth error: Spotify refresh token is invalid or has expired.
```

To reauthorize:

1. Visit `https://your-domain.com/api/spotify/login` in your browser while logged in to your Spotify account.
2. Approve the app again.
3. Copy the new refresh token from the callback page.
4. Update the `SPOTIFY_REFRESH_TOKEN` environment variable in your production environment (e.g. the Vercel dashboard).
5. Redeploy or trigger a new build.

---

## 9. Refresh token rotation

Spotify may issue a **new refresh token** during a token refresh cycle. When this happens, the server logs:

```
[Spotify] A new refresh token was issued. Update SPOTIFY_REFRESH_TOKEN in your environment variables...
New refresh token: AQAQfyEFmJ...
```

If you see this in your server logs, copy the new token and update `SPOTIFY_REFRESH_TOKEN` in your production environment. If you do not update it before the server restarts (or a new function instance starts), the component will fall back to the env-var token, which may no longer work.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Component shows "Nothing playing right now" even when a song is playing | Missing or expired refresh token | Follow step 5 or section 8 above |
| `/api/spotify/login` shows "Missing required environment variable" | Env vars not set | Check `.env.local` has all four variables |
| Callback page shows "OAuth state validation failed" | The state cookie expired (10-min window) | Go back to `/api/spotify/login` and complete the flow promptly |
| Token exchange failed | Redirect URI mismatch | Make sure the URI in `.env.local` matches exactly what is registered in the Spotify Dashboard |
| `QUOTA_EXCEEDED` in server logs | Too many requests across all your Spotify apps | Reduce polling frequency or wait for the quota window to reset |
| Artwork doesn't appear | Image domain not allowlisted | Confirm `i.scdn.co` is in `next.config.ts` under `images.remotePatterns` |

---

## Files created

| File | Purpose |
|---|---|
| `src/lib/spotify/types.ts` | TypeScript types for Spotify API shapes and normalised response |
| `src/lib/spotify/auth.ts` | OAuth helpers, token cache, refresh logic |
| `src/lib/spotify/api.ts` | Spotify API calls and response normalisation |
| `src/app/api/spotify/login/route.ts` | Initiates the OAuth flow |
| `src/app/api/spotify/callback/route.ts` | Handles the OAuth redirect |
| `src/app/api/spotify/now-playing/route.ts` | Returns normalised now-playing data |
| `src/components/SpotifyNowPlaying.tsx` | Client component with polling and animations |

## Files modified

| File | Change |
|---|---|
| `src/components/Footer.tsx` | Added `<SpotifyNowPlaying />` above the footer content |
| `next.config.ts` | Added `images.remotePatterns` for Spotify's CDN hostname |
| `.env.example` | Added Spotify environment variable documentation |

## Dependencies installed

None. All APIs used (`fetch`, `crypto`, Next.js Route Handlers, Framer Motion) are already available in the project.

---

## Spotify policy notes

- Your app is on the **Personal tier**, which supports up to **5 allowlisted users**. Because the portfolio reads *your* data and serves it to visitors server-side, only your account needs to be on the allowlist. Visitors never authorize with Spotify.
- Refresh tokens are valid for **6 months** from initial authorization. Plan to reauthorize twice a year.
- The Spotify logo is used in Spotify green (`#1DB954`) per their design guidelines — do not recolour it.
- This feature reads personal listening data for display on a personal, non-commercial portfolio, which is a permitted use under the Personal tier.
