'use client';

import { useMemo } from 'react';
import type { ProjectMetadata } from '@/types/drawing';
import {
  useDrawingStore,
  selectCurrentDrawing,
  selectCurrentDisciplineName,
  selectCurrentRegionKey,
  selectCurrentRevisionVersion,
} from '@/lib/store';
import { getRegionKeys, getRevisions } from '@/lib/metadata';
import SearchDrawing from '../sidebar/SearchDrawing';
import DrawingTree from '../sidebar/DrawingTree';
import DisciplineList from '../sidebar/DisciplineList';
import RegionList from '../sidebar/RegionList';
import RevisionList from '../sidebar/RevisionList';
import { Separator } from '@/components/ui/separator';

interface AppSidebarProps {
  metadata: ProjectMetadata;
}

/**
 * 사이드바 - 도면 탐색 계층 구조
 * 1. 도면 목록 (건물/배치도)
 * 2. 공종 목록 (선택된 도면의 공종)
 * 3. 지역 목록 (선택된 공종이 regions가 있을 때만)
 * 4. 리비전 목록 (선택된 공종/지역의 리비전)
 */
export default function AppSidebar({ metadata }: AppSidebarProps) {
  // 개별 selector 사용으로 불필요한 리렌더링 방지
  const selectedDrawingId = useDrawingStore((state) => state.selectedDrawingId);
  const selectedDiscipline = useDrawingStore(selectCurrentDisciplineName);
  const selectedRegionKey = useDrawingStore(selectCurrentRegionKey);
  const selectedRevisionVersion = useDrawingStore(selectCurrentRevisionVersion);

  // Action 함수들
  const selectDrawing = useDrawingStore((state) => state.selectDrawing);
  const selectDiscipline = useDrawingStore((state) => state.selectDiscipline);
  const selectRegion = useDrawingStore((state) => state.selectRegion);
  const selectRevision = useDrawingStore((state) => state.selectRevision);

  // 현재 선택된 도면
  const currentDrawing = useMemo(() => {
    if (!metadata || !selectedDrawingId) {
      return null;
    }
    return metadata.drawings[selectedDrawingId] ?? null;
  }, [metadata, selectedDrawingId]);

  // 현재 선택된 공종 데이터
  const currentDisciplineData = useMemo(() => {
    if (!currentDrawing || !selectedDiscipline) {
      return null;
    }
    return currentDrawing.disciplines?.[selectedDiscipline] ?? null;
  }, [currentDrawing, selectedDiscipline]);

  // 현재 표시할 리비전 목록
  const currentRevisions = useMemo(() => {
    if (!currentDrawing) {
      return [];
    }
    return getRevisions(
      currentDrawing,
      selectedDiscipline,
      selectedRegionKey
    );
  }, [currentDrawing, selectedDiscipline, selectedRegionKey]);

  return (
    <aside className="w-72 flex-shrink-0 border-r border-border bg-muted/30 overflow-y-auto">
      <div className="flex flex-col gap-4 p-4">
        {/* 1. 도면 & 공종 검색 */}
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
            빠른 검색
          </h3>
          <SearchDrawing
            drawings={metadata.drawings}
            selectedDrawingId={selectedDrawingId}
            onSelectDrawing={selectDrawing}
            onSelectDiscipline={selectDiscipline}
            onSelectRevision={selectRevision}
          />
        </div>

        <Separator />

        {/* 2. 도면 목록 */}
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
            도면
          </h3>
          <DrawingTree
            drawings={metadata.drawings}
            selectedDrawingId={selectedDrawingId}
            onSelect={selectDrawing}
          />
        </div>

        <Separator />

        {/* 2. 공종 목록 */}
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
            공종
          </h3>
          <DisciplineList
            drawing={currentDrawing}
            selectedDiscipline={selectedDiscipline}
            onSelect={selectDiscipline}
          />
        </div>

        {/* 3. 지역 목록 (조건부) */}
        {currentDisciplineData &&
          getRegionKeys(currentDisciplineData).length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                  지역
                </h3>
                <RegionList
                  disciplineData={currentDisciplineData}
                  selectedRegionKey={selectedRegionKey}
                  onSelect={selectRegion}
                />
              </div>
            </>
          )}

        {/* 4. 리비전 목록 */}
        {currentRevisions.length > 0 && (
          <>
            <Separator />
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                리비전
              </h3>
              <RevisionList
                revisions={currentRevisions}
                selectedRevisionVersion={selectedRevisionVersion}
                onSelect={selectRevision}
              />
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
