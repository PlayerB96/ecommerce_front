import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.lanumero1.com.pe",
        pathname: "/cdn/shop/**",
      },
    ],
  },
};

export default nextConfig;