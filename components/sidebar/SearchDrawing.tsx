'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import type { Drawing } from '@/types/drawing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface SearchResult {
  type: 'drawing' | 'discipline' | 'revision';
  drawingId: string;
  drawingName: string;
  displayText: string;
  matchedText: string;
}

interface SearchDrawingProps {
  drawings: Record<string, Drawing>;
  selectedDrawingId: string | null;
  onSelectDrawing: (drawingId: string) => void;
  onSelectDiscipline?: (discipline: string) => void;
  onSelectRevision?: (version: string) => void;
}

/**
 * 도면 & 공종 & 리비전 통합 검색 컴포넌트
 * - 도면명 검색
 * - 공종명 검색 (공종이 있는 도면 표시)
 * - 리비전 검색 (버전, 날짜, 설명으로 검색 가능)
 */
export default function SearchDrawing({
  drawings,
  selectedDrawingId,
  onSelectDrawing,
  onSelectDiscipline,
  onSelectRevision,
}: SearchDrawingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 컨테이너 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  // 도면, 공종, 리비전 통합 검색
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    const query = searchQuery.toLowerCase();
    const results: SearchResult[] = [];

    Object.values(drawings).forEach((drawing) => {
      // 1. 도면명 검색
      if (drawing.name.toLowerCase().includes(query)) {
        results.push({
          type: 'drawing',
          drawingId: drawing.id,
          drawingName: drawing.name,
          displayText: drawing.name,
          matchedText: 'drawing',
        });
      }

      // 2. 공종명 & 3. 리비전 검색
      if (drawing.disciplines) {
        Object.entries(drawing.disciplines).forEach(([disciplineName, disciplineData]) => {
          // 공종명 검색
          if (disciplineName.toLowerCase().includes(query)) {
            results.push({
              type: 'discipline',
              drawingId: drawing.id,
              drawingName: drawing.name,
              displayText: `${drawing.name} - ${disciplineName}`,
              matchedText: disciplineName,
            });
          }

          // 리비전 검색 (버전, 날짜, 설명 포함)
          const revisions = disciplineData.revisions || [];
          const regionRevisions = disciplineData.regions
            ? Object.values(disciplineData.regions).flatMap((region) => region.revisions || [])
            : [];

          [...revisions, ...regionRevisions].forEach((revision) => {
            const revisionMatches =
              revision.version.toLowerCase().includes(query) ||
              revision.date.toLowerCase().includes(query) ||
              revision.description.toLowerCase().includes(query);

            if (revisionMatches) {
              results.push({
                type: 'revision',
                drawingId: drawing.id,
                drawingName: drawing.name,
                displayText: `${drawing.name} - ${disciplineName} - ${revision.version} (${revision.date})`,
                matchedText: revision.version,
              });
            }
          });
        });
      }
    });

    return results;
  }, [drawings, searchQuery]);

  const handleClear = () => {
    setSearchQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* 검색 입력 필드 */}
      <div className="relative">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="도면, 공종, 리비전 검색..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => searchQuery && setIsOpen(true)}
          className="pl-8 pr-8 text-sm"
        />
        {searchQuery && (
          <button
            onClick={handleClear}
            className="absolute right-2 top-2.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 검색 결과 드롭다운 */}
      {isOpen && searchQuery.trim() && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-md z-50 max-h-64 overflow-y-auto">
          {searchResults.length === 0 ? (
            <div className="px-3 py-2 text-sm text-muted-foreground">
              검색 결과 없음
            </div>
          ) : (
            <div className="py-1">
              {searchResults.map((result) => (
                <div key={`${result.type}-${result.drawingId}-${result.displayText}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      'w-full justify-start px-3 h-8 text-sm rounded-none',
                      selectedDrawingId === result.drawingId
                        ? 'bg-accent text-accent-foreground'
                        : ''
                    )}
                    onClick={() => {
                      onSelectDrawing(result.drawingId);

                      // 검색 결과 유형에 따라 discipline과 revision 선택
                      if (result.type === 'discipline' && onSelectDiscipline) {
                        onSelectDiscipline(result.matchedText);
                      } else if (result.type === 'revision' && onSelectDiscipline && onSelectRevision) {
                        // revision 결과는 discipline 정보가 필요 - displayText에서 추출
                        const parts = result.displayText.split(' - ');
                        if (parts.length >= 2) {
                          onSelectDiscipline(parts[1]);
                          onSelectRevision(result.matchedText);
                        }
                      }

                      setIsOpen(false);
                      setSearchQuery('');
                    }}
                  >
                    <div className="flex items-center gap-2 w-full">
                      {/* 검색 타입 배지 */}
                      <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground flex-shrink-0 whitespace-nowrap">
                        {result.type === 'drawing' && '도면'}
                        {result.type === 'discipline' && '공종'}
                        {result.type === 'revision' && '리비전'}
                      </span>
                      {/* 텍스트 */}
                      <span className="truncate text-xs">
                        {result.displayText}
                      </span>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
