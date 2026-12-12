import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeftRight, X } from 'lucide-react';
import type { ThemeMode, UnifiedItem, ViewportMode } from '@/types';
import { BusinessSample, type SampleMode } from './BusinessSample';
import { sectionFor } from '@/lib/catalog';
import { TocRail } from './TocRail';

export type Experience = 'original' | SampleMode;

interface StageProps {
  item: UnifiedItem;
  partner?: UnifiedItem;
  items: UnifiedItem[];
  section: string;
  theme: ThemeMode;
  viewport: ViewportMode;
  experience: Experience;
  toc: boolean;
  immersive: boolean;
  toggleToc: () => void;
  jump: (section: string) => void;
  select: (key: string) => void;
  setPartner: (key: string) => void;
  swap: () => void;
}

function Pane({ item, right, stage }: { item: UnifiedItem; right?: boolean; stage: StageProps }) {
  const { partner, theme, viewport, section, experience, items, setPartner, swap, select, immersive } = stage;
  const src = theme === 'dark' && item.previewDark ? item.previewDark : item.previewLight;
  const id = sectionFor(item, section);
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);
  const target = viewport === 'mobile' ? 390 : viewport === 'tablet' ? 768 : 0;
  const scale = target && width ? Math.min(1, width / target) : 1;
  return (
    <div className="pane">
      {partner && !immersive && (
        <div className="pane-label">
          <select
            aria-label={right ? '右侧设计' : '左侧设计'}
            value={item.key}
            onChange={(e) => (right ? setPartner : select)(e.target.value)}
          >
            {items
              .filter((i) => i.key !== (right ? stage.item.key : partner.key))
              .map((i) => (
                <option key={i.key} value={i.key}>
                  {i.name}
                </option>
              ))}
          </select>
          {theme === 'dark' && !item.previewDark && <small>单主题</small>}
          {section && !id && experience === 'original' && <small>无对应章节</small>}
          {right ? (
            <button className="tool" aria-label="结束对比" onClick={() => setPartner('')}>
              <X />
            </button>
          ) : (
            <button className="tool" aria-label="交换两侧" onClick={swap}>
              <ArrowLeftRight />
            </button>
          )}
        </div>
      )}
      <div className="stage-space" ref={container}>
        <div
          id={right ? 'compareStageFrame' : 'previewStageFrame'}
          className="stage-frame"
          style={{ width: target || '100%', height: 100 / scale + '%', transform: 'scale(' + scale + ')' }}
        >
          {experience !== 'original' ? (
            <BusinessSample right={right} item={item} theme={theme} mode={experience} />
          ) : src ? (
            <iframe
              id={right ? 'compareFrame' : 'previewFrame'}
              title={item.name + ' 设计系统完整预览'}
              src={src + (id ? '#' + id : '')}
              className="block h-full w-full border-0 bg-background"
            />
          ) : (
            <span>暂无预览</span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Stage(props: StageProps) {
  const { partner, item, experience, immersive, viewport, toc, toggleToc, jump, section } = props;
  return (
    <div className="stage" data-compare={!!partner} data-viewport={viewport}>
      <Pane item={item} stage={props} />
      {partner && <Pane item={partner} stage={props} right />}
      {experience === 'original' && !immersive && (
        <TocRail
          sections={item.sections || []}
          activeSectionId={sectionFor(item, section)}
          open={toc}
          onToggle={toggleToc}
          onClose={toggleToc}
          onSelectSection={jump}
        />
      )}
    </div>
  );
}
