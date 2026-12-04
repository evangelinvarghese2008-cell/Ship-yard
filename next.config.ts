import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Ship-yard",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
