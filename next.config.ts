import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 이미지 최적화 설정
  images: {
    // webp 포맷 지원
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
