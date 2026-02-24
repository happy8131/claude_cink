/**
 * Zustand 전역 상태 스토어
 * 도면, 공종, 지역, 리비전 선택 상태 관리
 */

'use client';

import { create } from 'zustand';
import type { ProjectMetadata, Revision } from '@/types/drawing';
import { resolveActiveImageSrc, getSelectedRevision } from './metadata';

// ============================================================
// 스토어 타입 정의
// ============================================================

export interface DrawingStore {
  // ── 메타데이터 ──
  metadata: ProjectMetadata | null;

  // ── 선택 상태 ──
  selectedDrawingId: string | null;
  selectedDiscipline: string | null;
  selectedRegionKey: string | null;
  selectedRevisionVersion: string | null;

  // ── 액션 ──
  setMetadata: (metadata: ProjectMetadata) => void;
  selectDrawing: (drawingId: string) => void;
  selectDiscipline: (disciplineName: string) => void;
  selectRegion: (regionKey: string) => void;
  selectRevision: (version: string) => void;
  resetDisciplineSelection: () => void;
}

// ============================================================
// Zustand 스토어 생성
// ============================================================

export const useDrawingStore = create<DrawingStore>((set, get) => ({
  metadata: null,
  selectedDrawingId: null,
  selectedDiscipline: null,
  selectedRegionKey: null,
  selectedRevisionVersion: null,

  setMetadata: (metadata) => {
    set({ metadata });
  },

  selectDrawing: (drawingId) => {
    set({
      selectedDrawingId: drawingId,
      selectedDiscipline: null,
      selectedRegionKey: null,
      selectedRevisionVersion: null,
    });
  },

  selectDiscipline: (disciplineName) => {
    set({
      selectedDiscipline: disciplineName,
      selectedRegionKey: null,
      selectedRevisionVersion: null,
    });
  },

  selectRegion: (regionKey) => {
    set({
      selectedRegionKey: regionKey,
      selectedRevisionVersion: null,
    });
  },

  selectRevision: (version) => {
    set({
      selectedRevisionVersion: version,
    });
  },

  resetDisciplineSelection: () => {
    set({
      selectedDiscipline: null,
      selectedRegionKey: null,
      selectedRevisionVersion: null,
    });
  },
}));

// ============================================================
// Selector 함수들
// ============================================================

/**
 * 현재 표시할 이미지 경로를 결정하는 selector
 */
export function selectActiveImageSrc(state: DrawingStore): string | null {
  const {
    metadata,
    selectedDrawingId,
    selectedDiscipline,
    selectedRegionKey,
    selectedRevisionVersion,
  } = state;

  if (!metadata || !selectedDrawingId) {
    return null;
  }

  const drawing = metadata.drawings[selectedDrawingId];
  if (!drawing) {
    return null;
  }

  return resolveActiveImageSrc(
    drawing,
    selectedDiscipline,
    selectedRegionKey,
    selectedRevisionVersion
  );
}

/**
 * 현재 선택된 도면 객체를 반환하는 selector
 */
export function selectCurrentDrawing(state: DrawingStore) {
  const { metadata, selectedDrawingId } = state;

  if (!metadata || !selectedDrawingId) {
    return null;
  }

  return metadata.drawings[selectedDrawingId] ?? null;
}

/**
 * 현재 선택된 리비전 객체를 반환하는 selector
 */
export function selectCurrentRevision(state: DrawingStore): Revision | null {
  const {
    metadata,
    selectedDrawingId,
    selectedDiscipline,
    selectedRegionKey,
    selectedRevisionVersion,
  } = state;

  if (!metadata || !selectedDrawingId) {
    return null;
  }

  const drawing = metadata.drawings[selectedDrawingId];
  if (!drawing) {
    return null;
  }

  return getSelectedRevision(
    drawing,
    selectedDiscipline,
    selectedRegionKey,
    selectedRevisionVersion
  );
}

/**
 * 현재 선택된 도면 이름을 반환하는 selector
 */
export function selectCurrentDrawingName(state: DrawingStore): string | null {
  const drawing = selectCurrentDrawing(state);
  return drawing?.name ?? null;
}

/**
 * 현재 선택된 공종 이름을 반환하는 selector
 */
export function selectCurrentDisciplineName(state: DrawingStore): string | null {
  return state.selectedDiscipline ?? null;
}

/**
 * 현재 선택된 region 키를 반환하는 selector
 */
export function selectCurrentRegionKey(state: DrawingStore): string | null {
  return state.selectedRegionKey ?? null;
}

/**
 * 현재 선택된 리비전 버전을 반환하는 selector
 */
export function selectCurrentRevisionVersion(
  state: DrawingStore
): string | null {
  const revision = selectCurrentRevision(state);
  return revision?.version ?? null;
}

// ============================================================
// Hook: 전체 정보를 한번에 조회 (최소 리렌더링 위해 selector 패턴 유지)
// ============================================================

/**
 * 헤더 브레드크럼에 필요한 현재 상태 정보
 * 무한 루프 방지를 위해 각 필드별로 별도 selector 사용
 */
export function useCurrentBreadcrumb() {
  const projectName = useDrawingStore((state) => state.metadata?.project.name ?? '');
  const drawingName = useDrawingStore(selectCurrentDrawingName);
  const disciplineName = useDrawingStore(selectCurrentDisciplineName);
  const regionKey = useDrawingStore(selectCurrentRegionKey);
  const revisionVersion = useDrawingStore(selectCurrentRevisionVersion);

  return {
    projectName,
    drawingName,
    disciplineName,
    regionKey,
    revisionVersion,
  };
}

/**
 * 도면 뷰어에 필요한 정보
 * 무한 루프 방지를 위해 각 필드별로 별도 selector 사용
 */
export function useViewerInfo() {
  const imageSrc = useDrawingStore(selectActiveImageSrc);
  const drawing = useDrawingStore(selectCurrentDrawing);
  const revision = useDrawingStore(selectCurrentRevision);

  return {
    imageSrc,
    drawing,
    revision,
  };
}

/**
 * 정보 패널에 필요한 정보
 * 무한 루프 방지를 위해 각 필드별로 별도 selector 사용
 */
export function useInfoPanelData() {
  const drawingName = useDrawingStore(selectCurrentDrawingName);
  const disciplineName = useDrawingStore(selectCurrentDisciplineName);
  const regionKey = useDrawingStore(selectCurrentRegionKey);
  const revisionVersion = useDrawingStore(selectCurrentRevisionVersion);
  const revision = useDrawingStore(selectCurrentRevision);

  return {
    drawingName,
    disciplineName,
    regionKey,
    revisionVersion,
    revision,
  };
}
