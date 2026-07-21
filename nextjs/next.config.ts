import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb", // Menaikkan batas payload Server Actions menjadi 4MB
    },
  },
};

export default nextConfig;