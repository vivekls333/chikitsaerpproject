import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Off on purpose. With the full home page, inlining put the 72 kB stylesheet into the HTML
    // three times (the <style> tag plus two copies in the RSC payload): 495 kB HTML vs 284 kB,
    // and Lighthouse mobile 78–83 vs 88–90. One cached 12 kB (gzip) stylesheet wins.
    inlineCss: false,
  },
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
