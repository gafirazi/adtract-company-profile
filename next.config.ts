import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export, deployed as static assets (Cloudflare / Netlify).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
