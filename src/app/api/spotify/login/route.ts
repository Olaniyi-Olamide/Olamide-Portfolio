/**
 * GET /api/spotify/login
 *
 * Initiates the Spotify Authorization Code flow.
 * Generates a CSRF state token, stores it in a secure HttpOnly cookie,
 * then redirects the browser to Spotify's authorization page.
 *
 * This route is only for the portfolio owner to authorize their account.
 * Visitors never interact with it.
 */

import { type NextRequest, NextResponse } from 'next/server';
import { buildAuthorizationUrl, generateOAuthState } from '@/src/lib/spotify/auth';

export const dynamic = 'force-dynamic';

export async function GET(_request: NextRequest): Promise<NextResponse> {
  try {
    const state = generateOAuthState();
    const authUrl = buildAuthorizationUrl(state);

    const response = NextResponse.redirect(authUrl);

    // Store the state in a secure HttpOnly SameSite cookie for CSRF validation
    response.cookies.set('spotify_oauth_state', state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 10, // 10 minutes — enough time to complete the OAuth flow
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
