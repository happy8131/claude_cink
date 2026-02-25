'use client';

import { Building2, ChevronRight } from 'lucide-react';
import { useCurrentBreadcrumb } from '@/lib/store';

/**
 * 상단 헤더 - 프로젝트명 및 브레드크럼 표시
 *
 * 브레드크럼: 프로젝트명 > 도면명 > 공종명 > [지역명] > 리비전
 */
export default function AppHeader() {
  const breadcrumb = useCurrentBreadcrumb();

  const items: { label: string; icon?: typeof Building2 }[] = [
    {
      label: breadcrumb.projectName || 'CINK',
      icon: Building2,
    },
  ];

  // 도면명
  if (breadcrumb.drawingName) {
    items.push({
      label: breadcrumb.drawingName,
    }); 
  }

  // 공종명
  if (breadcrumb.disciplineName) {
    items.push({
      label: breadcrumb.disciplineName,
    });
  }

  // 지역명 (구조 공종에서 regions 있을 때만)
  if (breadcrumb.regionKey) {
    items.push({
      label: `${breadcrumb.regionKey} 구역`,
    });
  }

  // 리비전 버전
  if (breadcrumb.revisionVersion) {
    items.push({
      label: breadcrumb.revisionVersion,
    });
  }

  return (
    <header className="flex h-14 items-center gap-2 border-b border-border bg-background px-4">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          {/* 아이콘 (첫 항목만) */}
          {idx === 0 && item.icon && (
            <>
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{item.label}</span>
            </>
          )}

          {/* 텍스트 (두 번째 항목부터) */}
          {idx > 0 && (
            <>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-foreground">{item.label}</span>
            </>
          )}
        </div>
      ))}

      {/* 선택 없을 때 안내 메시지 */}
      {items.length === 1 && (
        <span className="ml-2 text-sm text-muted-foreground">
          왼쪽에서 도면을 선택하세요
        </span>
      )}
    </header>
  );
}
