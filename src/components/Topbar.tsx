import { Check, ListTree, Monitor, PanelLeftOpen, Smartphone, Sparkles, Star, Tablet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { CatalogType, ThemeMode, ViewMode, ViewportMode } from '@/types';

interface TopbarProps {
  title: string;
  icon?: string;
  catalog: CatalogType;
  view: ViewMode;
  theme: ThemeMode;
  viewport: ViewportMode;
  hasControls: boolean;
  hasDualTheme: boolean;
  hasToc: boolean;
  tocOpen: boolean;
  isFavorite: boolean;
  promptCopied: boolean;
  drawerOpen: boolean;
  sidebarCollapsed: boolean;
  onToggleDrawer: () => void;
  onExpandSidebar: () => void;
  onToggleFavorite: () => void;
  onCopyPrompt: () => void;
  onToggleToc: () => void;
  onViewChange: (view: ViewMode) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onViewportChange: (viewport: ViewportMode) => void;
}

export function Topbar({
  title,
  icon,
  catalog,
  view,
  theme,
  viewport,
  hasControls,
  hasDualTheme,
  hasToc,
  tocOpen,
  isFavorite,
  promptCopied,
  drawerOpen,
  sidebarCollapsed,
  onToggleDrawer,
  onExpandSidebar,
  onToggleFavorite,
  onCopyPrompt,
  onToggleToc,
  onViewChange,
  onThemeChange,
  onViewportChange,
}: TopbarProps) {
  const isPreview = view === 'preview';

  return (
    <header className="flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 max-md:gap-2 max-md:px-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <Button
          id="btnMenu"
          variant="outline"
          size="default"
          aria-expanded={drawerOpen}
          aria-controls="sidebar"
          onClick={onToggleDrawer}
          className="shrink-0 md:hidden"
        >
          目录
        </Button>
        {sidebarCollapsed ? (
          <Button
            id="btnExpandSidebar"
            variant="ghost"
            size="icon"
            title="展开侧栏"
            aria-label="展开侧栏"
            onClick={onExpandSidebar}
            className="hidden shrink-0 md:inline-flex"
          >
            <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : null}
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden shrink-0 text-xs text-muted-foreground md:inline">
            {catalog === 'styles' ? '流派' : '品牌'} /
          </span>
          {icon ? (
            <span className="hidden h-[18px] w-[18px] shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-foreground/[0.06] md:flex">
              <img src={icon} alt="" aria-hidden="true" width={14} height={14} className="h-3.5 w-3.5 object-contain" />
            </span>
          ) : null}
          <h1 id="topbarTitle" className="m-0 truncate text-[15px] font-semibold text-foreground">
            {title}
          </h1>
        </div>
      </div>

      {hasControls ? (
        <div id="topbarControls" className="flex shrink-0 items-center gap-2 max-sm:gap-1">
          <button
            id="btnCopyPrompt"
            type="button"
            title="复制选型指令（用于 0-plan / 0-build）"
            aria-label="复制选型指令"
            onClick={onCopyPrompt}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium transition-colors cursor-pointer hover:bg-muted max-sm:w-8 max-sm:justify-center max-sm:px-0',
              promptCopied ? 'border-primary text-foreground' : 'text-card-foreground hover:text-foreground'
            )}
          >
            {promptCopied ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            )}
            <span className="max-sm:hidden">{promptCopied ? '已复制' : '选型指令'}</span>
          </button>

          <button
            id="btnToggleFavorite"
            type="button"
            title={isFavorite ? '取消收藏' : '收藏'}
            aria-label={isFavorite ? '取消收藏' : '收藏'}
            aria-pressed={isFavorite}
            onClick={onToggleFavorite}
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer hover:bg-muted',
              isFavorite ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Star className={cn('h-4 w-4', isFavorite && 'fill-primary')} aria-hidden="true" />
          </button>

          {isPreview && hasToc ? (
            <button
              id="btnToggleToc"
              type="button"
              title="页面目录"
              aria-label="页面目录"
              aria-pressed={tocOpen}
              onClick={onToggleToc}
              className={cn(
                'hidden h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer sm:inline-flex',
                tocOpen
                  ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <ListTree className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}

          {isPreview ? (
            <div
              id="viewportGroup"
              className="hidden items-center rounded-lg bg-background p-0.5 md:inline-flex"
              role="group"
              aria-label="视口宽度"
            >
              <button
                id="btnViewportDesktop"
                type="button"
                title="桌面视口"
                aria-label="桌面视口"
                aria-pressed={viewport === 'desktop'}
                onClick={() => onViewportChange('desktop')}
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer',
                  viewport === 'desktop'
                    ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                id="btnViewportTablet"
                type="button"
                title="平板视口 (768px)"
                aria-label="平板视口"
                aria-pressed={viewport === 'tablet'}
                onClick={() => onViewportChange('tablet')}
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer',
                  viewport === 'tablet'
                    ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                id="btnViewportMobile"
                type="button"
                title="手机视口 (390px)"
                aria-label="手机视口"
                aria-pressed={viewport === 'mobile'}
                onClick={() => onViewportChange('mobile')}
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer',
                  viewport === 'mobile'
                    ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          <div className="inline-flex items-center rounded-lg bg-background p-0.5" role="group" aria-label="视图切换">
            <button
              id="btnViewPreview"
              type="button"
              aria-pressed={isPreview}
              onClick={() => onViewChange('preview')}
              className={cn(
                'h-7 rounded-md px-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer max-md:px-2',
                isPreview
                  ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              预览
            </button>
            <button
              id="btnViewDoc"
              type="button"
              aria-pressed={!isPreview}
              onClick={() => onViewChange('doc')}
              className={cn(
                'h-7 rounded-md px-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer max-md:px-2',
                !isPreview
                  ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              规范文档
            </button>
          </div>

          {isPreview && hasDualTheme ? (
            <div id="themeGroup" className="inline-flex items-center rounded-lg bg-background p-0.5" role="group" aria-label="预览主题">
              <button
                id="btnThemeLight"
                type="button"
                aria-pressed={theme === 'light'}
                onClick={() => onThemeChange('light')}
                className={cn(
                  'h-7 rounded-md px-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer max-md:px-2',
                  theme === 'light'
                    ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                浅色
              </button>
              <button
                id="btnThemeDark"
                type="button"
                aria-pressed={theme === 'dark'}
                onClick={() => onThemeChange('dark')}
                className={cn(
                  'h-7 rounded-md px-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer max-md:px-2',
                  theme === 'dark'
                    ? 'bg-accent text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                深色
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
