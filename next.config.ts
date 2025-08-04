import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      issuer: {
        and: [/\.(ts|tsx)$/],
      },
      use: ['@svgr/webpack'],
    });

    return config;
  },
  // other Next.js config options can go here
};

export default nextConfig;
