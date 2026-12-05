import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "https://xweet.in/bg-remover",
        permanent: true,
      },
      {
        source: "/passport",
        destination: "https://xweet.in/passport",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
