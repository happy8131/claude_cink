import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 이미지 최적화 설정
  images: {
    // 도면 이미지는 최대 4000x4000 정도까지 지원
    sizes: [300, 600, 1200, 2400],
    // webp 포맷 지원
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
