import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@opalacorp/ametista'],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
