/**
 * 메타데이터 처리 유틸 함수들
 */

import type {
  Drawing,
  ProjectMetadata,
  DisciplineData,
  Revision,
  Region,
} from '@/types/drawing';

// ============================================================
// 도면 트리 구조 생성
// ============================================================

export interface DrawingTreeNode {
  drawing: Drawing;
  children: Drawing[];
}

/**
 * parent/child 관계 기반 도면 트리 구조 생성
 * - parent === null인 도면을 최상위로 반환
 * - 각 부모 아래에 자식 도면들을 배열로 포함
 */
export function buildDrawingTree(
  drawings: Record<string, Drawing>
): DrawingTreeNode[] {
  const roots = Object.values(drawings).filter((d) => d.parent === null);

  return roots.map((root) => ({
    drawing: root,
    children: Object.values(drawings).filter((d) => d.parent === root.id),
  }));
}

// ============================================================
// 도면의 공종 목록
// ============================================================

/**
 * 특정 도면의 공종 이름들을 배열로 반환
 */
export function getDisciplineNames(drawing: Drawing): string[] {
  return Object.keys(drawing.disciplines ?? {});
}

// ============================================================
// 이미지 경로 결정
// ============================================================

/**
 * 현재 선택 상태에 따라 표시할 이미지 경로를 결정
 *
 * 우선순위:
 * 1. revisionVersion 선택 시 해당 revision 이미지
 * 2. region 선택 시 region의 최신 revision 이미지
 * 3. discipline 선택 (regions 없음) 시 discipline의 최신 revision 이미지
 * 4. discipline 선택 (regions 있음) + region 미선택 시 discipline.image
 * 5. drawingId만 선택 시 drawing.image
 */
export function resolveActiveImageSrc(
  drawing: Drawing,
  disciplineName: string | null,
  regionKey: string | null,
  revisionVersion: string | null
): string | null {
  // drawingId만 선택된 경우
  if (!disciplineName) {
    return drawing.image ? `/drawings/${drawing.image}` : null;
  }

  const disciplineData = drawing.disciplines?.[disciplineName];
  if (!disciplineData) {
    return drawing.image ? `/drawings/${drawing.image}` : null;
  }

  // regions가 있는 공종 (예: 구조)
  if (disciplineData.regions) {
    // region이 선택되지 않은 경우, 공종의 기본 이미지 반환
    if (!regionKey) {
      if (disciplineData.image) {
        return `/drawings/${disciplineData.image}`;
      }
      return drawing.image ? `/drawings/${drawing.image}` : null;
    }

    // region이 선택된 경우, 해당 region의 이미지 반환
    const region = disciplineData.regions[regionKey];
    if (!region) {
      return null;
    }

    // revisionVersion이 지정된 경우
    if (revisionVersion) {
      const targetRevision = region.revisions.find(
        (r) => r.version === revisionVersion
      );
      return targetRevision ? `/drawings/${targetRevision.image}` : null;
    }

    // 최신 revision 반환 (배열 마지막)
    const latestRevision = region.revisions[region.revisions.length - 1];
    return latestRevision ? `/drawings/${latestRevision.image}` : null;
  }

  // 일반 공종 (regions 없음)
  const revisions = disciplineData.revisions ?? [];

  // revisionVersion이 지정된 경우
  if (revisionVersion) {
    const targetRevision = revisions.find((r) => r.version === revisionVersion);
    return targetRevision ? `/drawings/${targetRevision.image}` : null;
  }

  // 최신 revision 반환 (배열 마지막)
  if (revisions.length > 0) {
    const latestRevision = revisions[revisions.length - 1];
    return `/drawings/${latestRevision.image}`;
  }

  // revisions가 없으면 discipline 기본 이미지 또는 drawing 기본 이미지
  if (disciplineData.image) {
    return `/drawings/${disciplineData.image}`;
  }

  return drawing.image ? `/drawings/${drawing.image}` : null;
}

// ============================================================
// 리비전 정보 조회
// ============================================================

/**
 * 현재 선택된 리비전 객체를 반환
 */
export function getSelectedRevision(
  drawing: Drawing,
  disciplineName: string | null,
  regionKey: string | null,
  revisionVersion: string | null
): Revision | null {
  if (!disciplineName) {
    return null;
  }

  const disciplineData = drawing.disciplines?.[disciplineName];
  if (!disciplineData) {
    return null;
  }

  let revisions: Revision[] = [];

  // regions가 있는 공종
  if (disciplineData.regions && regionKey) {
    const region = disciplineData.regions[regionKey];
    revisions = region?.revisions ?? [];
  } else if (!disciplineData.regions) {
    // 일반 공종
    revisions = disciplineData.revisions ?? [];
  }

  if (revisions.length === 0) {
    return null;
  }

  if (revisionVersion) {
    return revisions.find((r) => r.version === revisionVersion) ?? null;
  }

  // 최신 revision 반환
  return revisions[revisions.length - 1];
}

// ============================================================
// region 목록 조회
// ============================================================

/**
 * 특정 공종의 region 키 목록 반환
 */
export function getRegionKeys(disciplineData: DisciplineData): string[] {
  if (!disciplineData.regions) {
    return [];
  }
  return Object.keys(disciplineData.regions);
}

// ============================================================
// revision 목록 조회
// ============================================================

/**
 * 현재 선택 상태에 해당하는 revision 목록 반환
 */
export function getRevisions(
  drawing: Drawing,
  disciplineName: string | null,
  regionKey: string | null
): Revision[] {
  if (!disciplineName) {
    return [];
  }

  const disciplineData = drawing.disciplines?.[disciplineName];
  if (!disciplineData) {
    return [];
  }

  // regions가 있는 공종
  if (disciplineData.regions && regionKey) {
    const region = disciplineData.regions[regionKey];
    return region?.revisions ?? [];
  }

  // 일반 공종
  if (!disciplineData.regions) {
    return disciplineData.revisions ?? [];
  }

  return [];
}
