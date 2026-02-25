import AppLayout from '@/components/layout/AppLayout';
import { ProjectMetadata } from '@/types/drawing';
import metadata from '@/data/metadata.json' assert { type: 'json' };

/**
 * 홈 페이지 - 도면 뷰어 메인
 *
 * 서버 컴포넌트에서 metadata를 import하여 AppLayout에 전달
 * AppLayout은 클라이언트 컴포넌트로 metadata를 prop으로 받아 Zustand store 초기화
 */
export default function Home() {
  return <AppLayout metadata={metadata as unknown as ProjectMetadata} />;
}
