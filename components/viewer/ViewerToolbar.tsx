'use client';

import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ViewerToolbarProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
}

/**
 * 도면 뷰어 툴바 - 줌인, 줌아웃, 화면맞춤 버튼
 */
export default function ViewerToolbar({
  onZoomIn,
  onZoomOut,
  onFit,
}: ViewerToolbarProps) {
  return (
    <div className="absolute right-4 top-4 flex gap-2 rounded-lg border border-border bg-background/95 p-2 shadow-md">
      <Button
        size="icon"
        variant="outline"
        onClick={onZoomIn}
        title="확대"
        aria-label="확대"
        className="h-9 w-9"
      >
        <ZoomIn className="h-4 w-4" />
      </Button>

      <Button
        size="icon"
        variant="outline"
        onClick={onZoomOut}
        title="축소"
        aria-label="축소"
        className="h-9 w-9"
      >
        <ZoomOut className="h-4 w-4" />
      </Button>

      <div className="h-9 w-px bg-border" />

      <Button
        size="icon"
        variant="outline"
        onClick={onFit}
        title="화면에 맞추기"
        aria-label="화면에 맞추기"
        className="h-9 w-9"
      >
        <Maximize2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
