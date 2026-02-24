'use client';

import { useEffect } from 'react';
import type { ProjectMetadata } from '@/types/drawing';
import { useDrawingStore } from '@/lib/store';
import AppHeader from './AppHeader';
import AppSidebar from './AppSidebar';
import DrawingViewer from '../viewer/DrawingViewer';
import InfoPanel from '../info/InfoPanel';

interface AppLayoutProps {
  metadata: ProjectMetadata;
}

/**
 * 3-panel 레이아웃 (헤더 + 사이드바/뷰어 + 정보패널)
 * - 서버 컴포넌트에서 metadata prop으로 받음
 * - useEffect에서 Zustand store에 metadata 초기화
 */
export default function AppLayout({ metadata }: AppLayoutProps) {
  const setMetadata = useDrawingStore((state) => state.setMetadata);
  const selectDrawing = useDrawingStore((state) => state.selectDrawing);

  // metadata를 store에 초기화 + 기본 도면(전체 배치도) 자동 선택
  useEffect(() => {
    if (metadata) {
      setMetadata(metadata);
      // 전체 배치도(id="00")를 기본으로 선택
      selectDrawing('00');
    }
  }, [metadata, setMetadata, selectDrawing]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* 헤더 */}
      <AppHeader />

      {/* 메인 영역: 사이드바 + 뷰어 */}
      {metadata && (
        <div className="flex flex-1 overflow-hidden">
          <AppSidebar metadata={metadata} />
          <DrawingViewer />
        </div>
      )}

      {/* 하단 정보 패널 */}
      <InfoPanel />
    </div>
  );
}
