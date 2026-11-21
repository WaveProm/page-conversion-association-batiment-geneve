import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  experimental: { typedEnv: true },
  images: { qualities: [100], formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
