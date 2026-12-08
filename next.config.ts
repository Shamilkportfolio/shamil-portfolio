import type { NextConfig } from "next";

// Tailwind is wired through postcss.config.mjs, which works with the
// webpack builds this project uses (see the "dev" and "build" scripts).
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
