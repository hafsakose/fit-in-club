import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@fitinclub/shared'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
