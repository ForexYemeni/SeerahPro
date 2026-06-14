import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    'preview-chat-83bc84c2-aaec-4582-ae85-2bc5356153c5.space-z.ai',
  ],
};

export default nextConfig;
