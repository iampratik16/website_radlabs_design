import type { NextConfig } from "next";

// GitHub Pages serves static files from a subpath, so the export build needs
// a basePath. Gated on an env var: `npm run dev` and any server deploy are
// unaffected, and only the Pages workflow sets it.
const pages = process.env.GITHUB_PAGES === "1";
const repo = "/website_radlabs_design";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: { optimizePackageImports: ["framer-motion"] },
  ...(pages
    ? {
        output: "export" as const,
        basePath: repo,
        assetPrefix: `${repo}/`,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
