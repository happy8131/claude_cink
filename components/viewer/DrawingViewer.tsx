'use client';

import { useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import type { ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import { useViewerInfo } from '@/lib/store';
import DrawingCanvas from './DrawingCanvas';
import ViewerToolbar from './ViewerToolbar';

/**
 * 도면 뷰어 - react-zoom-pan-pinch를 활용한 줌/팬 기능
 * 이미지 변경 시 자동으로 화면맞춤 처리
 */
export default function DrawingViewer() {
  const transformRef = useRef<ReactZoomPanPinchRef>(null);
  const { imageSrc } = useViewerInfo();

  // 이미지 변경 시 transform 초기화 (자동 fit)
  useEffect(() => {
    if (transformRef.current && imageSrc) {
      requestAnimationFrame(() => {
        transformRef.current?.resetTransform();
      });
    }
  }, [imageSrc]);

  const handleZoomIn = () => {
    if (transformRef.current) {
      transformRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (transformRef.current) {
      transformRef.current.zoomOut();
    }
  };

  const handleFit = () => {
    if (transformRef.current) {
      transformRef.current.resetTransform();
    }
  };

  return (
    <div className="relative flex flex-1 overflow-hidden bg-neutral-100">
      <TransformWrapper
        ref={transformRef}
        initialScale={1}
        minScale={0.1}
        maxScale={10}
        centerOnInit={true}
        wheel={{ step: 0.1 }}
      >
        <TransformComponent
          wrapperStyle={{ width: '100%', height: '100%' }}
          contentStyle={{ width: '100%', height: '100%' }}
        >
          <DrawingCanvas imageSrc={imageSrc} />
        </TransformComponent>
      </TransformWrapper>

      <ViewerToolbar
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFit={handleFit}
      />
    </div>
  );
}
