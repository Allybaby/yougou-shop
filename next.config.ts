import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 图片域名配置
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // 压缩
  compress: true,
  // 性能优化
  poweredByHeader: false,
};

export default nextConfig;
