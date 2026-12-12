import * as React from 'react';
import { PanelLeftClose, Search, Star, X, LayoutGrid, List, SlidersHorizontal, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { FilterMode, UnifiedItem } from '@/types';

interface SidebarProps {
  gallery: boolean;
  onGallery: (open: boolean) => void;
  children: React.ReactNode;
  count: number;
  criteria: boolean;
  reset: () => void;
  items: UnifiedItem[];
  activeKey: string;
  search: string;
  filter: FilterMode;
  favoritesCount: number;
  isFavorite: (key: string) => boolean;
  drawerOpen: boolean;
  collapsed: boolean;
  onSelectItem: (key: string) => void;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: FilterMode) => void;
  onToggleFavorite: (key: string) => void;
  onCloseDrawer: () => void;
  onCollapse: () => void;
  onStepItem: (delta: -1 | 1) => void;
}

export function Sidebar({
  gallery,
  onGallery,
  children,
  count,
  criteria,
  reset,
  items,
  activeKey,
  search,
  filter,
  favoritesCount,
  isFavorite,
  drawerOpen,
  collapsed,
  onSelectItem,
  onSearchChange,
  onFilterChange,
  onToggleFavorite,
  onCloseDrawer,
  onCollapse,
  onStepItem,
}: SidebarProps) {
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    document.querySelector('#navList [aria-current]')?.scrollIntoView({ block: 'nearest' });
  }, [activeKey, filter, search]);
  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && items.length) {
      onSelectItem(items.find((item) => item.key === activeKey)?.key || items[0].key);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      onStepItem(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      onStepItem(-1);
    } else if (event.key === 'Escape' && search) {
      event.preventDefault();
      onSearchChange('');
    }
  };

  return (
    <>
      <aside
        id="sidebar"
        aria-label="设计系统目录"
        className={cn(
          'z-30 flex h-full w-[260px] shrink-0 flex-col border-r border-border bg-card',
          collapsed && 'md:hidden',
          'max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:w-[264px] max-md:transition-transform max-md:duration-200 max-md:ease-out',
          drawerOpen
            ? 'max-md:translate-x-0 max-md:visible max-md:pointer-events-auto'
            : 'max-md:-translate-x-full max-md:invisible max-md:pointer-events-none',
        )}
      >
        <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-border px-3.5">
          <button
            className="flex cursor-pointer items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            onClick={() => onGallery(true)}
          >
            <Layers className="size-5 text-primary-hover" />
            Design Preview
          </button>
          <div className="flex items-center gap-1">
            <Button
              id="btnCollapseSidebar"
              variant="ghost"
              size="icon"
              title="折叠侧栏"
              aria-label="折叠侧栏"
              className="hidden md:inline-flex"
              onClick={onCollapse}
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              id="btnCloseDrawer"
              variant="outline"
              size="sm"
              aria-label="收起目录"
              className="md:hidden"
              onClick={onCloseDrawer}
            >
              收起
            </Button>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 border-b border-border px-2.5 pt-2.5 pb-2">
          <div className="mode-switch">
            <button id="showGallery" aria-pressed={gallery} onClick={() => onGallery(true)}>
              <LayoutGrid />
              画廊
            </button>
            <button id="showList" aria-pressed={!gallery} onClick={() => onGallery(false)}>
              <List />
              列表
            </button>
          </div>
          <div className="relative flex items-center">
            {!search && (
              <kbd className="pointer-events-none absolute right-3 z-10 text-xs text-muted-foreground">/</kbd>
            )}
            <Search
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="sidebarSearch"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              aria-label="搜索"
              className="border-transparent bg-background pl-8 pr-7"
            />
            {search ? (
              <button
                type="button"
                aria-label="清空搜索"
                onClick={() => onSearchChange('')}
                className="absolute right-1.5 inline-flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="library-tabs" role="group" aria-label="筛选条件">
            {(
              [
                ['all', '全部'],
                ['brand', '品牌'],
                ['style', '风格'],
                ['layout', '布局'],
                ['favorites', '收藏'],
                ['recent', '最近'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                id={'btnFilter' + id[0].toUpperCase() + id.slice(1)}
                aria-pressed={filter === id}
                title={id === 'favorites' ? '收藏 (' + favoritesCount + ')' : label}
                onClick={() => onFilterChange(id)}
              >
                {id === 'favorites' ? '收藏 (' + favoritesCount + ')' : label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
            <span aria-live="polite">
              {items.length} / {count} 项{filter === 'favorites' && ' · 已收藏 ' + favoritesCount}
            </span>
            <button
              className="flex items-center gap-1.5 cursor-pointer hover:text-foreground aria-expanded:text-foreground"
              aria-expanded={expanded}
              id="toggleFacets"
              onClick={() => setExpanded((v) => !v)}
            >
              <SlidersHorizontal size={13} />
              筛选{criteria && ' · 已选'}
            </button>
          </div>
          {(expanded || filter === 'favorites' || criteria) && (
            <div className="facets" data-open={expanded}>
              {children}
            </div>
          )}
        </div>

        <nav
          id="navList"
          className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2.5 py-2"
          aria-label="条目列表"
        >
          {items.length === 0 ? (
            <div className="flex flex-col items-start gap-2 px-2 py-4 text-xs text-muted-foreground">
              <span>
                {search || criteria
                  ? '无匹配条目'
                  : filter === 'favorites'
                    ? '暂无收藏条目'
                    : filter === 'style'
                      ? '暂无已导入流派'
                      : '暂无条目'}
              </span>
              {search || criteria ? (
                <Button variant="outline" size="sm" onClick={reset}>
                  清空筛选
                </Button>
              ) : null}
            </div>
          ) : (
            items.map((item) => {
              const isActive = item.key === activeKey;
              const starred = isFavorite(item.key);
              return (
                <div key={item.key} className="group relative flex items-center" data-key={item.key}>
                  <button
                    type="button"
                    title={item.name}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => onSelectItem(item.key)}
                    className={cn(
                      'relative flex min-h-9 w-full items-center gap-2.5 rounded-md py-1.5 pl-2.5 pr-8 text-left text-[13px] font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'bg-accent font-semibold text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                        : 'text-card-foreground hover:bg-muted/70 hover:text-foreground',
                    )}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-primary"
                      />
                    ) : null}
                    {item.icon ? (
                      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-foreground/[0.06]">
                        <img
                          src={item.icon}
                          alt=""
                          aria-hidden="true"
                          width={18}
                          height={18}
                          className="nav-icon block h-[18px] w-[18px] rounded-[4px] object-contain"
                        />
                      </span>
                    ) : null}
                    <span className="min-w-0 truncate">{item.name}</span>
                  </button>
                  <button
                    type="button"
                    title={starred ? '取消收藏' : '收藏'}
                    aria-label={`${starred ? '取消收藏' : '收藏'} ${item.name}`}
                    aria-pressed={starred}
                    onClick={() => onToggleFavorite(item.key)}
                    className={cn(
                      'absolute right-1.5 inline-flex h-6 w-6 items-center justify-center rounded transition-opacity cursor-pointer',
                      starred
                        ? 'text-primary opacity-100'
                        : 'text-muted-foreground opacity-0 hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100',
                    )}
                  >
                    <Star className={cn('h-3.5 w-3.5', starred && 'fill-primary')} aria-hidden="true" />
                  </button>
                </div>
              );
            })
          )}
        </nav>
      </aside>

      {drawerOpen ? (
        <div
          id="sidebarBackdrop"
          aria-hidden="true"
          onClick={onCloseDrawer}
          className="fixed inset-0 z-20 bg-background/80 md:hidden"
        />
      ) : null}
    </>
  );
}
