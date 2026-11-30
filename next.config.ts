import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/cv': ['./assets/cv/HAMDHAN-NAHEEM.pdf', './assets/cv/HAMDHAN_NAHEEM-SE.pdf'],
  },
};

export default nextConfig;
