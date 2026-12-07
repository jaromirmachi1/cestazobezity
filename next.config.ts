import type { NextConfig } from "next";

/**
 * Normal build (dev / Sanity Studio):   `npm run build`
 * Static export for the live root domain: `npm run export:root`
 *   → no basePath, writes ./out, upload its contents to Active24 `web/`.
 *   (This is what the GitHub Action runs on every push to main.)
 * Static export for uitherapy.com/projects/cestazobezity: `npm run export:uitherapy`
 * Both exports set EXPORT_STATIC=1; EXPORT_BASE_PATH is optional (empty = served at domain root).
 */
const staticExport = process.env.EXPORT_STATIC === "1";
const basePath = process.env.EXPORT_BASE_PATH || "";

const shared: NextConfig = {
  // "page.studio.tsx" (the Sanity Studio route) is only picked up in the normal build;
  // the static export leaves it out.
  pageExtensions: staticExport ? ["tsx", "ts"] : ["tsx", "ts", "studio.tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const nextConfig: NextConfig = staticExport
  ? {
      ...shared,
      output: "export",
      ...(basePath ? { basePath } : {}),
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      ...shared,
      cacheComponents: true,
      partialPrefetching: true,
    };

export default nextConfig;
