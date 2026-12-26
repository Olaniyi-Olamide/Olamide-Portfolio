import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allow the local network IP to connect to HMR in development.
  // This is needed when accessing the dev server from a network address
  // (e.g. http://10.20.113.56:3000) instead of localhost.
  allowedDevOrigins: ['10.20.113.56', '127.0.0.1'],

  images: {
    remotePatterns: [
      {
        // Spotify CDN — album artwork images
        protocol: 'https',
        hostname: 'i.scdn.co',
        pathname: '/image/**',
      },
      {
        // Spotify mosaic artwork (playlist cover, etc.)
        protocol: 'https',
        hostname: 'mosaic.scdn.co',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
