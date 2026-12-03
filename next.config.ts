import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "normaprostorage.blob.core.windows.net",
        pathname: "**", // acepta todos los paths
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**", // portadas de los vídeos de YouTube
      },
    ],
  },
  allowedDevOrigins: ["normapro.local", "instituto.local"],
};

export default nextConfig;
