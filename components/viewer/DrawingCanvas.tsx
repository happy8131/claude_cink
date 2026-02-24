'use client';

import Image from 'next/image';

interface DrawingCanvasProps {
  imageSrc: string | null;
}

/**
 * 도면 이미지를 렌더링하는 캔버스
 * react-zoom-pan-pinch의 TransformComponent 내부에서 사용
 */
export default function DrawingCanvas({ imageSrc }: DrawingCanvasProps) {
  if (!imageSrc) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-neutral-100">
        <div className="text-center">
          <p className="text-muted-foreground">도면을 선택하세요</p>
        </div>
      </div>
    );
  }

  // 파일명에서 도면 설명 추출 (예: 00_overall.png → 00 overall)
  const fileName = imageSrc.split('/').pop()?.replace(/\.png$/, '').replace(/_/g, ' ') || '도면';

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Image
        src={imageSrc}
        alt={`건설 도면: ${fileName}`}
        fill
        style={{ objectFit: 'contain' }}
        priority={true}
        loading="eager"
      />
    </div>
  );
}
