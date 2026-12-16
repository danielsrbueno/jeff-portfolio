import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      // TODO: add the production image host used by Jeff's real portfolio photos.
      // Example:
      // {
      //   protocol: "https",
      //   hostname: "images.example-cdn.com",
      // },
    ],
  },
};

export default nextConfig;
