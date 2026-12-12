import { useLayoutEffect } from 'react';
import { Sparkles, Columns2, Star, PanelLeftOpen, SearchX, ArrowRight } from 'lucide-react';
import type { UnifiedItem } from '@/types';
import { Button } from './ui/button';
import { facets } from '@/lib/catalog';

export function Palette({
  colors,
  copy,
  limit,
}: {
  colors?: string[];
  copy: (value: string) => void;
  limit?: number;
}) {
  return (
    <div className="palette" aria-label="复制色值">
      {colors?.slice(0, limit).map((value) => (
        <button
          key={value}
          aria-label={'复制 ' + value}
          title={'复制 ' + value}
          style={{ backgroundColor: value }}
          onClick={() => copy(value)}
        />
      ))}
    </div>
  );
}

interface GalleryProps {
  onRecommend: () => void;
  items: UnifiedItem[];
  favorites: Set<string>;
  toggle: (key: string) => void;
  select: (key: string) => void;
  copy: (value: string) => void;
  pin: (key: string) => void;
  pinned?: UnifiedItem;
  scene?: string;
  setScene: (scene: string) => void;
  collapsed: boolean;
  openMenu: () => void;
  reset: () => void;
  scroll: { current: number };
  title: string;
}

export function Gallery({
  onRecommend,
  items,
  favorites,
  toggle,
  select,
  copy,
  pin,
  pinned,
  scene,
  setScene,
  collapsed,
  openMenu,
  reset,
  scroll,
  title,
}: GalleryProps) {
  useLayoutEffect(() => {
    const el = document.getElementById('gallery')!;
    el.scrollTop = scroll.current;
    return () => {
      scroll.current = el.scrollTop;
    };
  }, [scroll]);
  return (
    <>
      <header className="gallery-header">
        <button
          className={collapsed ? 'tool' : 'tool md:hidden!'}
          id="btnMenu"
          aria-label="打开目录"
          onClick={openMenu}
        >
          <PanelLeftOpen />
        </button>
        <h1>{title}</h1>
        <span className="text-muted-foreground text-xs">{items.length}</span>
        {!pinned && (
          <Button id="openRecommend" className="ml-auto" onClick={onRecommend}>
            <Sparkles size={14} />
            本地推荐
          </Button>
        )}
        {pinned && (
          <button className="tool ml-auto" onClick={() => pin('')}>
            取消对比 · {pinned.name} ×
          </button>
        )}
      </header>
      <div
        id="gallery"
        className="gallery-scroll"
        onScroll={(e) => {
          scroll.current = e.currentTarget.scrollTop;
        }}
      >
        <div className="scene-row">
          {['', ...facets.场景].map((value) => (
            <button key={value} aria-pressed={(scene || '') === value} onClick={() => setScene(value)}>
              {value || '全部场景'}
            </button>
          ))}
        </div>
        {pinned && <p className="mb-4 text-card-foreground">选择另一套设计，与 {pinned.name} 并排查看</p>}
        {items.length === 0 && (
          <div className="gallery-empty">
            <SearchX size={28} />
            暂无符合条件的设计
            <Button variant="outline" onClick={reset}>
              查看全部设计
            </Button>
          </div>
        )}
        <div className="gallery-grid">
          {items.map((item) => {
            const starred = favorites.has(item.key);
            return (
              <article key={item.key} data-item={item.key} className="gallery-item" data-pinned={pinned === item}>
                <button className="cover" onClick={() => select(item.key)} aria-label={'查看 ' + item.name}>
                  {item.visual?.thumb ? (
                    <img src={item.visual.thumb} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span>{item.name}</span>
                  )}
                </button>
                <div className="gallery-meta">
                  <button className="gallery-name" title={item.name} onClick={() => select(item.key)}>
                    {item.icon && <img src={item.icon} alt="" loading="lazy" />}
                    <span>{item.name}</span>
                  </button>
                  <button
                    className="tool"
                    aria-pressed={pinned === item}
                    title="选择对比"
                    aria-label={'对比 ' + item.name}
                    onClick={() => pin(item.key)}
                  >
                    {pinned && pinned !== item ? <ArrowRight /> : <Columns2 />}
                  </button>
                  <button
                    className="tool"
                    aria-label={(starred ? '取消收藏 ' : '收藏 ') + item.name}
                    title={starred ? '取消收藏' : '收藏'}
                    aria-pressed={starred}
                    onClick={() => toggle(item.key)}
                  >
                    <Star fill={starred ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs text-muted-foreground">
                    {item.kind === 'brand' ? '品牌' : item.referenceRole === 'layout' ? '布局' : '风格'} ·{' '}
                    {item.keywords?.slice(0, 2).join(' / ') || item.group}
                  </span>
                  <Palette colors={item.visual?.colors} copy={copy} limit={5} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
