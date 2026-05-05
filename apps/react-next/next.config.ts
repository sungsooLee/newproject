import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';

const nextConfig: NextConfig = {
  outputFileTracingRoot: fileURLToPath(new URL('../..', import.meta.url)),
  productionBrowserSourceMaps: true,
  sassOptions: {
    sourceMap: true,
    silenceDeprecations: ['legacy-js-api']
  }
};

export default nextConfig;
