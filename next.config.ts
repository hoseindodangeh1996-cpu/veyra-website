import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - default: full Next.js server (proxy locale redirect, /api/inquiry, image optimisation)
 *  - STATIC_EXPORT=true: plain static files for GitHub Pages (see scripts/build-pages.mjs)
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: !isStaticExport,
  partialPrefetching: !isStaticExport,
  ...(isStaticExport
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
