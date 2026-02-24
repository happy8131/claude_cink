'use client';

import { useInfoPanelData } from '@/lib/store';

/**
 * 하단 정보 패널 - 현재 선택된 도면/공종/리비전 정보 표시
 */
export default function InfoPanel() {
  const {
    drawingName,
    disciplineName,
    regionKey,
    revisionVersion,
    revision,
  } = useInfoPanelData();

  return (
    <footer className="h-32 flex-shrink-0 border-t border-border bg-muted/50 p-4">
      <div className="flex h-full flex-col gap-3 text-sm">
        {/* 기본 정보 */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground">도면</p>
            <p className="truncate font-medium">
              {drawingName || '-'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground">공종</p>
            <p className="truncate font-medium">
              {disciplineName || '-'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground">
              {regionKey ? '지역' : '리비전'}
            </p>
            <p className="truncate font-medium">
              {regionKey ? `${regionKey} 구역` : revisionVersion || '-'}
            </p>
          </div>

          {regionKey && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                리비전
              </p>
              <p className="truncate font-medium">
                {revisionVersion || '-'}
              </p>
            </div>
          )}
        </div>

        {/* 리비전 상세 정보 */}
        {revision && (
          <div className="space-y-1 border-t border-border pt-2">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                날짜
              </p>
              <p className="text-sm">{revision.date}</p>
            </div>

            {revision.description && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  설명
                </p>
                <p className="line-clamp-2 text-sm">{revision.description}</p>
              </div>
            )}

            {revision.changes && revision.changes.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  변경사항
                </p>
                <ul className="line-clamp-2 text-sm">
                  {revision.changes.map((change, idx) => (
                    <li key={idx} className="text-xs">
                      • {change}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </footer>
  );
}
