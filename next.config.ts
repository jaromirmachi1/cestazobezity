import type { NextConfig } from "next";

/**
 * Normal build: `npm run build`.
 * Static export for uitherapy.com/projects/cestazobezity: `npm run export:uitherapy`
 * (sets EXPORT_BASE_PATH, writes ./out — copy its contents to uitherapy/public/projects/cestazobezity).
 */
const basePath = process.env.EXPORT_BASE_PATH;

const shared: NextConfig = {
  // "page.studio.tsx" (the Sanity Studio route) is only picked up in the normal build;
  // the static export below leaves it out.
  pageExtensions: basePath ? ["tsx", "ts"] : ["tsx", "ts", "studio.tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const nextConfig: NextConfig = basePath
  ? {
      ...shared,
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      ...shared,
      cacheComponents: true,
      partialPrefetching: true,
    };

export default nextConfig;
