'use client';

import type { Drawing } from '@/types/drawing';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DisciplineListProps {
  drawing: Drawing | null;
  selectedDiscipline: string | null;
  onSelect: (disciplineName: string) => void;
}

/**
 * 공종 목록 - 선택된 도면의 공종들을 나열
 */
export default function DisciplineList({
  drawing,
  selectedDiscipline,
  onSelect,
}: DisciplineListProps) {
  // 도면이 없거나 선택되지 않은 경우
  if (!drawing) {
    return (
      <div className="px-2 py-2 text-xs text-muted-foreground">
        도면을 선택하세요
      </div>
    );
  }

  // 도면의 disciplines 가져오기
  const disciplineNames = Object.keys(drawing.disciplines ?? {});

  if (disciplineNames.length === 0) {
    return (
      <div className="px-2 py-2 text-xs text-muted-foreground">
        공종 없음
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {disciplineNames.map((name) => (
        <Button
          key={name}
          variant="ghost"
          size="sm"
          className={cn(
            'h-8 w-full justify-start text-sm',
            selectedDiscipline === name
              ? 'bg-accent text-accent-foreground'
              : ''
          )}
          onClick={() => onSelect(name)}
        >
          {name}
        </Button>
      ))}
    </div>
  );
}
