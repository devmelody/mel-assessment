import type { NextConfig } from "next";
import { env } from "./app/env";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        hostname: "*",
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${env.baseUrl}/api/:path*/`,
      },
    ];
  },
};

export default nextConfig;
