import type { NextConfig } from "next";

// Static export for Cloudflare: `next build` writes plain HTML to /out.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
