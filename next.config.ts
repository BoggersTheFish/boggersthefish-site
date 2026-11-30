import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: isGitHubPages ? "/boggersthefish-site" : "" },
  basePath: isGitHubPages ? "/boggersthefish-site" : undefined,
  assetPrefix: isGitHubPages ? "/boggersthefish-site/" : undefined,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "opengraph.githubassets.com" },
      { protocol: "https", hostname: "github.com" },
    ],
  },
  // Deployment must pass the same checks as local development.
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
