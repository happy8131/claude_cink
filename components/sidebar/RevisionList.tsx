'use client';

import type { Revision } from '@/types/drawing';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RevisionListProps {
  revisions: Revision[];
  selectedRevisionVersion: string | null;
  onSelect: (version: string) => void;
}

/**
 * 리비전 목록 - 선택된 공종/지역의 리비전들을 나열
 */
export default function RevisionList({
  revisions,
  selectedRevisionVersion,
  onSelect,
}: RevisionListProps) {
  if (revisions.length === 0) {
    return (
      <div className="px-2 py-2 text-xs text-muted-foreground">
        리비전 없음
      </div>
    );
  }

  // 역순 표시 (최신부터)
  const reversedRevisions = [...revisions].reverse();

  return (
    <div className="space-y-1">
      {reversedRevisions.map((revision) => (
        <Button
          key={revision.version}
          variant="ghost"
          size="sm"
          className={cn(
            'h-auto w-full justify-start text-left text-xs',
            selectedRevisionVersion === revision.version
              ? 'bg-accent text-accent-foreground'
              : ''
          )}
          onClick={() => onSelect(revision.version)}
        >
          <div className="flex flex-col gap-0.5">
            <span className="font-medium">{revision.version}</span>
            <span className="text-xs opacity-75">{revision.date}</span>
            {revision.description && (
              <span className="truncate text-xs opacity-60">
                {revision.description}
              </span>
            )}
          </div>
        </Button>
      ))}
    </div>
  );
}
