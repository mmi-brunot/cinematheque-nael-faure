import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exo 1 : Cache Components (directive "use cache", coquille statique + streaming)
  cacheComponents: true,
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
