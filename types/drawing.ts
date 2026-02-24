/**
 * CINK 도면 뷰어 타입 정의
 */

// ============================================================
// 기본 변환 정보
// ============================================================

export interface ImageTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  relativeTo?: string; // 공종 레벨의 imageTransform에 존재
}

export interface PolygonTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export interface Polygon {
  vertices: [number, number][];
  polygonTransform: PolygonTransform;
}

// ============================================================
// 리비전 (Revision)
// ============================================================

export interface Revision {
  version: string; // "REV1", "REV1A", "REV2B" 등
  image: string; // 이미지 파일명
  date: string; // "2024-01-15"
  description: string;
  changes: string[];
  imageTransform?: ImageTransform; // 일부 revision에만 존재
  polygon?: Polygon; // 일부 revision에만 존재
}

// ============================================================
// 지역 (Region) - 구조 공종처럼 영역이 나뉘는 경우
// ============================================================

export interface Region {
  polygon: Polygon;
  revisions: Revision[];
}

// ============================================================
// 공종 (Discipline)
// ============================================================

export interface DisciplineData {
  image?: string; // 공종 기본 이미지
  imageTransform?: ImageTransform;
  polygon?: Polygon;
  revisions?: Revision[];
  regions?: Record<string, Region>; // A, B 등 지역별 분리
}

// ============================================================
// 도면 위치 (배치도 상의 위치)
// ============================================================

export interface DrawingPosition {
  vertices: [number, number][];
  imageTransform: ImageTransform;
}

// ============================================================
// 도면 (Drawing)
// ============================================================

export interface Drawing {
  id: string;
  name: string;
  image: string; // 기본 도면 이미지
  parent: string | null;
  position?: DrawingPosition | null;
  disciplines?: Record<string, DisciplineData>;
}

// ============================================================
// 메타데이터 루트
// ============================================================

export interface ProjectMetadata {
  project: {
    name: string;
    unit: string;
  };
  disciplines: Array<{ name: string }>;
  drawings: Record<string, Drawing>;
}

// ============================================================
// UI 상태 타입 (Zustand 스토어용)
// ============================================================

export interface SelectionState {
  drawingId: string | null;
  disciplineName: string | null;
  regionKey: string | null; // "A" | "B" | null
  revisionVersion: string | null;
}

// 현재 표시 중인 이미지 정보 (파생 상태)
export interface ActiveImageInfo {
  imageSrc: string; // /drawings/{filename}
  drawingName: string;
  disciplineName: string | null;
  regionKey: string | null;
  revision: Revision | null;
}
