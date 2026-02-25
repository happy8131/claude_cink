'use client';

import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import type { Drawing } from '@/types/drawing';
import type { DrawingTreeNode } from '@/lib/metadata';
import { buildDrawingTree } from '@/lib/metadata';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DrawingTreeProps {
  drawings: Record<string, Drawing>;
  selectedDrawingId: string | null;
  onSelect: (drawingId: string) => void;
}

/**
 * 도면 트리 - 부모/자식 관계 표시
 * parent=null인 도면이 최상위, parent=도면ID인 도면이 자식으로 들여쓰기됨
 */
export default function DrawingTree({
  drawings,
  selectedDrawingId,
  onSelect,
}: DrawingTreeProps) {
  const treeNodes = useMemo(() => buildDrawingTree(drawings), [drawings]);

  return (
    <div className="space-y-1">
      {treeNodes.map((node) => (
            <div key={node.drawing.id}>
              {/* 부모 도면 */}
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'h-8 w-full justify-start gap-2 px-2 text-sm',
                  selectedDrawingId === node.drawing.id
                    ? 'bg-accent text-accent-foreground'
                    : ''
                )}
                onClick={() => onSelect(node.drawing.id)}
              >
                {node.children.length > 0 && (
                  <ChevronRight className="h-4 w-4 flex-shrink-0" />
                )}
                {node.children.length === 0 && (
                  <div className="h-4 w-4 flex-shrink-0" />
                )}
                <span className="truncate">{node.drawing.name}</span>
              </Button>

              {/* 자식 도면들 */}
              {node.children.map((child) => (
                <Button
                  key={child.id}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'h-8 w-full justify-start gap-2 px-2 pl-8 text-sm',
                    selectedDrawingId === child.id
                      ? 'bg-accent text-accent-foreground'
                      : ''
                  )}
                  onClick={() => onSelect(child.id)}
                >
                  <div className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{child.name}</span>
                </Button>
              ))}
            </div>
          ))}
    </div>
  );
}
