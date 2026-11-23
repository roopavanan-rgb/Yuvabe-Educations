import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images uploaded from /admin are served from Neon Object Storage
    remotePatterns: [{ protocol: "https", hostname: "**.storage.**.aws.neon.tech" }],
  },
  experimental: {
    // Admin image uploads go through a server action (default limit is 1 MB)
    serverActions: { bodySizeLimit: "10mb" },
  },
};

export default nextConfig;
