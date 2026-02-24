# CINK 프로젝트 코드리뷰 메모리

## 프로젝트 개요
- 건설 도면 탐색/관리 시스템 (CINK)
- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- 상태관리: Zustand v5
- UI: shadcn/ui (radix-ui 기반), lucide-react 아이콘
- 도면 뷰어: react-zoom-pan-pinch

## 핵심 아키텍처 결정
- 서버 컴포넌트 (page.tsx)에서 metadata.json을 import → AppLayout (클라이언트)으로 prop 전달
- AppLayout의 useEffect에서 Zustand store 초기화 (setMetadata + selectDrawing('00'))
- 선택 상태 계층: drawingId -> disciplineName -> regionKey -> revisionVersion
- selector 함수들을 store 파일에 별도 분리하여 리렌더링 최적화

## 반복되는 패턴
- 각 사이드바 섹션 컴포넌트는 동일한 구조: null 체크 → 빈 상태 UI → 목록 렌더링
- cn() 유틸로 조건부 Tailwind 클래스 적용 (선택 상태 하이라이트)
- 모든 컴포넌트 상단에 'use client' 지시어
- 한국어 JSDoc 주석 + 섹션 구분선(===) 패턴

## 발견된 주요 이슈 (첫 리뷰)
- DrawingTree.tsx: buildDrawingTree() 매 렌더마다 호출 (useMemo 미사용)
- DrawingTree.tsx: 들여쓰기 비일관성 (4칸 vs 2칸 혼재)
- AppHeader.tsx: items 배열에 key로 idx 사용 (안티패턴)
- AppLayout.tsx: metadata prop truthy 체크 불필요 (항상 존재)
- DrawingViewer.tsx: setTimeout(0) 사용 → requestAnimationFrame 권장
- DrawingCanvas.tsx: priority={true} + loading="eager" 중복 속성
- SearchDrawing.tsx: 검색 결과에서 공종/리비전 선택 시 해당 공종 자동 선택 미구현
- AppSidebar.tsx: useDrawingStore() 전체 구독 (selectCurrentDrawing selector 미사용)
- InfoPanel.tsx: revision.changes 배열 key로 idx 사용
- AppSidebar.tsx: 주석 번호 오류 (2번이 두 번 등장 - 도면/공종 모두 2번)
- store.ts의 'use client' 지시어는 라이브러리 파일에 불필요할 수 있음
- page.tsx: `as unknown as ProjectMetadata` 타입 단언 사용 (위험)

## 팀 컨벤션 확인된 사항
- 2칸 들여쓰기 (대부분 준수, DrawingTree 일부 예외)
- 변수/함수명 영문, 주석 한국어
- Tailwind CSS 유틸리티 클래스 우선
- TypeScript 인터페이스 활용
- 컴포넌트 파일명 PascalCase
