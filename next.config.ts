import 'dotenv/config'; // Ensures .env variables are loaded for the Next.js process

import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    allowedDevOrigins: ['https://6000-firebase-studio-1748670149962.cluster-bg6uurscprhn6qxr6xwtrhvkf6.cloudworkstations.dev'],
  },
};

export default nextConfig;
