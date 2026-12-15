import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output is for the Docker deployment; Netlify uses its own adapter.
  output: process.env.NETLIFY ? undefined : "standalone",
};

export default nextConfig;
