import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/AqiraCraft-Valentines-Week" : "",
  assetPrefix: isGitHubPages ? "/AqiraCraft-Valentines-Week/" : undefined,
  trailingSlash: true,
  reactCompiler: true,
  cacheComponents: false,
  devIndicators: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
  },
  allowedDevOrigins: ["**.app", "**.dev", "**.ai"],
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  turbopack: {
    rules: {
      "*.{jsx,tsx}": {
        condition: { not: "foreign" },
        loaders: [require.resolve("@ideavo/webpack-tagger")],
      },
    },
  },
} as NextConfig;

export default nextConfig;
