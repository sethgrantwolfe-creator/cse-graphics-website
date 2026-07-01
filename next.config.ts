import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(isGithubPages && {
    basePath: "/cse-graphics-website",
    assetPrefix: "/cse-graphics-website/",
  }),
};

export default nextConfig;
