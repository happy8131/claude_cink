'use client';

import type { DisciplineData } from '@/types/drawing';
import { getRegionKeys } from '@/lib/metadata';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RegionListProps {
  disciplineData: DisciplineData | null;
  selectedRegionKey: string | null;
  onSelect: (regionKey: string) => void;
}

/**
 * 지역(Region) 목록 - 구조 공종처럼 regions가 있는 공종에서만 표시
 * 예: A 구역, B 구역
 */
export default function RegionList({
  disciplineData,
  selectedRegionKey,
  onSelect,
}: RegionListProps) {
  // 공종이 없거나 regions가 없는 경우
  if (!disciplineData) {
    return (
      <div className="px-2 py-2 text-xs text-muted-foreground">
        공종을 선택하세요
      </div>
    );
  }

  const regionKeys = getRegionKeys(disciplineData);

  if (regionKeys.length === 0) {
    return null;
  }

  return (
    <div className="space-y-1">
      {regionKeys.map((key) => (
        <Button
          key={key}
          variant="ghost"
          size="sm"
          className={cn(
            'h-8 w-full justify-start text-sm',
            selectedRegionKey === key
              ? 'bg-accent text-accent-foreground'
              : ''
          )}
          onClick={() => onSelect(key)}
        >
          {key} 구역
        </Button>
      ))}
    </div>
  );
}
