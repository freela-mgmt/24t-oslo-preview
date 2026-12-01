import type { NextConfig } from 'next';
import config from './config/default.json';
const nextConfig: NextConfig = { output: 'export', trailingSlash: true, basePath: config.basePath, images: { unoptimized: true }, transpilePackages: ['@24t/core','@24t/design-system'], typescript: { tsconfigPath: 'tsconfig.json' } };
export default nextConfig;
