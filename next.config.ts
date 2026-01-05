import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true, // ACEASTA ESTE SETAREA CRUCIALĂ
    contentDispositionType: 'attachment',
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "jumpshare.com" },
    ],
  },
};

export default nextConfig;