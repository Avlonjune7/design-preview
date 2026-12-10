import { useEffect, useMemo, useRef, useState } from 'react';
import { DocViewer } from '@/components/DocViewer';
import { Sidebar } from '@/components/Sidebar';
import { TocRail } from '@/components/TocRail';
import { Topbar } from '@/components/Topbar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { FilterMode, ThemeMode, UnifiedItem, ViewMode, ViewportMode, WorkbenchData } from '@/types';

const initialData: WorkbenchData = window.__WORKBENCH_DATA__ || { brands: [], styles: [] };
const FAVORITES_STORAGE_KEY = 'design-preview:favorites:v1';

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function buildSelectionPrompt(item: UnifiedItem): string {
  if (item.kind === 'brand') {
    const targetDoc = item.skillDocPath || `brands/${item.id}/DESIGN.md`;
    return [
      `/0-plan 本项目采用设计参考·品牌蓝本「${item.name}」（me-ui: ${targetDoc}）作为唯一主参考（如需叠加可选布局参考或局部借用其他规范，须具体到页面/区域）。`,
      '请按需只读该规范锁定字体、色彩、圆角与组件层级；首切片先出单文件黄金骨架 HTML 供我肉眼确认，再固化项目根 DESIGN.md 并映射为 shadcn 语义变量，后续增量页面一律只认该项目根 DESIGN.md。',
    ].join('\n');
  }
  const targetDoc = item.skillDocPath || `styles/${item.id}.md`;
  if (item.referenceRole === 'layout') {
    return [
      `/0-plan 在当前项目主参考之上，叠加可选布局参考「${item.name}」（me-ui: ${targetDoc}），仅用于【请填写页面或区域】。`,
      '请按需只读该布局规范，只借用其内容排布与空间结构，不替换项目主参考的视觉语言与 DESIGN.md 语义变量。',
    ].join('\n');
  }
  return [
    `/0-plan 本项目采用设计参考·风格蓝本「${item.name}」（me-ui: ${targetDoc}）作为唯一主参考（如需叠加可选布局参考或局部借用其他规范，须具体到页面/区域）。`,
    '请按需只读该规范锁定视觉语言、物理 Token 与风格红线；首切片先出单文件黄金骨架 HTML 供我肉眼确认，再固化项目根 DESIGN.md 并映射为 shadcn 语义变量，后续增量页面一律只认该项目根 DESIGN.md。',
  ].join('\n');
}

export function App() {
  const [data, setData] = useState<WorkbenchData>(initialData);
  const [activeKey, setActiveKey] = useState<string>(
    initialData.brands[0]
      ? `brands:${initialData.brands[0].id}`
      : initialData.styles[0]
        ? `styles:${initialData.styles[0].id}`
        : ''
  );
  const [view, setView] = useState<ViewMode>('preview');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [search, setSearch] = useState<string>('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [tocOpen, setTocOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [sectionHash, setSectionHash] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [promptCopied, setPromptCopied] = useState<boolean>(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const allItems = useMemo<UnifiedItem[]>(
    () => [
      ...data.brands.map((item) => ({ ...item, kind: 'brand' as const, key: `brands:${item.id}` })),
      ...data.styles.map((item) => ({ ...item, kind: 'style' as const, key: `styles:${item.id}` })),
    ],
    [data]
  );

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const favoritesCount = useMemo(
    () => allItems.filter((item) => favoriteSet.has(item.key)).length,
    [allItems, favoriteSet]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      if (filter === 'brand' && item.kind !== 'brand') return false;
      if (filter === 'style' && item.kind !== 'style') return false;
      if (filter === 'favorites' && !favoriteSet.has(item.key)) return false;
      if (!q) return true;
      const haystack = [item.name, item.id, item.group || '', ...(item.keywords || [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allItems, search, filter, favoriteSet]);

  const currentItem = useMemo(
    () => allItems.find((item) => item.key === activeKey) || allItems[0] || null,
    [allItems, activeKey]
  );

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [favorites]);

  const toggleFavorite = (key: string) => {
    setFavorites((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
  };

  const handleCopyPrompt = async () => {
    if (!currentItem) return;
    const prompt = buildSelectionPrompt(currentItem);
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(prompt);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
    } catch {
      window.prompt('剪贴板权限受限，请手动复制选型指令：', prompt);
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        document.getElementById('btnMenu')?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    window.__WORKBENCH_TEST_HOOK__ = {
      getState: () => ({
        activeKey,
        view,
        theme,
        search,
        filter,
        drawerOpen,
      }),
      simulateMissingPreview: () => {
        setData((prev) => {
          if (!currentItem) return prev;
          const bucket = currentItem.kind === 'style' ? 'styles' : 'brands';
          return {
            ...prev,
            [bucket]: prev[bucket].map((item) =>
              item.id === currentItem.id ? { ...item, previewLight: '', previewDark: '' } : item
            ),
          };
        });
        setView('preview');
      },
      simulateEmptyStyles: () => {
        setData((prev) => ({ ...prev, styles: [] }));
        setFilter('style');
      },
    };
  }, [activeKey, view, theme, search, filter, drawerOpen, currentItem]);

  const handleSelectItem = (key: string) => {
    setActiveKey(key);
    setActiveSectionId('');
    setSectionHash('');
    setDrawerOpen(false);
  };

  const handleSelectSection = (id: string) => {
    setActiveSectionId(id);
    try {
      const target = iframeRef.current?.contentDocument?.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    } catch {
      // file:// cross-origin fallback uses hash navigation
    }
    setSectionHash(`#${id}`);
  };

  const handleStepItem = (delta: -1 | 1) => {
    if (filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((item) => item.key === activeKey);
    const nextIdx = idx < 0 ? 0 : (idx + delta + filteredItems.length) % filteredItems.length;
    handleSelectItem(filteredItems[nextIdx].key);
  };

  const isEmptyStyles = filter === 'style' && data.styles.length === 0;
  const hasDualTheme = Boolean(currentItem?.previewLight && currentItem?.previewDark);
  const sections = currentItem?.sections || [];
  const baseTargetUrl = currentItem
    ? theme === 'dark' && currentItem.previewDark
      ? currentItem.previewDark
      : currentItem.previewLight
    : '';
  const targetUrl = baseTargetUrl && sectionHash ? `${baseTargetUrl}${sectionHash}` : baseTargetUrl;

  return (
    <div id="appShell" className="relative flex h-dvh w-full overflow-hidden bg-background text-foreground">
      <Sidebar
        items={filteredItems}
        activeKey={currentItem?.key || ''}
        search={search}
        filter={filter}
        favoritesCount={favoritesCount}
        isFavorite={(key) => favoriteSet.has(key)}
        drawerOpen={drawerOpen}
        collapsed={sidebarCollapsed}
        onSelectItem={handleSelectItem}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
        onToggleFavorite={toggleFavorite}
        onCloseDrawer={() => setDrawerOpen(false)}
        onCollapse={() => setSidebarCollapsed(true)}
        onStepItem={handleStepItem}
      />

      <main className="flex h-full min-w-0 flex-1 flex-col bg-background">
        <Topbar
          title={isEmptyStyles ? '流派' : currentItem?.name || 'Design Preview'}
          icon={!isEmptyStyles ? currentItem?.icon : undefined}
          catalog={currentItem?.kind === 'style' ? 'styles' : 'brands'}
          view={view}
          theme={theme}
          viewport={viewport}
          hasControls={!isEmptyStyles && Boolean(currentItem)}
          hasDualTheme={hasDualTheme}
          hasToc={sections.length > 0}
          tocOpen={tocOpen}
          isFavorite={currentItem ? favoriteSet.has(currentItem.key) : false}
          promptCopied={promptCopied}
          drawerOpen={drawerOpen}
          sidebarCollapsed={sidebarCollapsed}
          onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
          onExpandSidebar={() => setSidebarCollapsed(false)}
          onToggleFavorite={() => currentItem && toggleFavorite(currentItem.key)}
          onCopyPrompt={handleCopyPrompt}
          onToggleToc={() => setTocOpen((prev) => !prev)}
          onViewChange={setView}
          onThemeChange={(nextTheme) => {
            setTheme(nextTheme);
            setActiveSectionId('');
            setSectionHash('');
          }}
          onViewportChange={setViewport}
        />

        <section className="relative min-h-0 min-w-0 flex-1 overflow-hidden bg-background" aria-label="内容区">
          {isEmptyStyles ? (
            <div id="stylesEmpty" className="flex h-full w-full items-center justify-center p-6">
              <div className="flex w-full max-w-[420px] flex-col items-start gap-3 rounded-lg border border-border bg-card p-6">
                <h2 className="m-0 text-base font-semibold text-foreground">暂无已导入流派</h2>
                <p className="m-0 text-[13px] text-card-foreground">
                  当前尚未导入流派内容，您可以先返回全部目录浏览完整样板。
                </p>
                <Button
                  id="btnBackBrands"
                  onClick={() => {
                    setFilter('all');
                    setDrawerOpen(false);
                  }}
                >
                  返回全部
                </Button>
              </div>
            </div>
          ) : !currentItem ? (
            <div id="previewMissing" className="flex h-full w-full items-center justify-center p-6">
              <div className="flex w-full max-w-[420px] flex-col items-start gap-3 rounded-lg border border-border bg-card p-6">
                <h2 className="m-0 text-base font-semibold text-foreground">暂无可用条目</h2>
                <p className="m-0 text-[13px] text-card-foreground">当前目录下暂无可展示的设计规范。</p>
              </div>
            </div>
          ) : view === 'doc' ? (
            <DocViewer docPath={currentItem.docPath} markdown={currentItem.markdown || ''} />
          ) : targetUrl ? (
            <div className="flex h-full w-full justify-center bg-background md:p-2">
              <div
                id="previewStageFrame"
                className={cn(
                  'relative h-full max-w-full bg-background transition-[width] duration-200 ease-out md:rounded-[10px] md:border md:border-border md:overflow-hidden',
                  viewport === 'desktop' && 'w-full',
                  viewport === 'tablet' && 'w-full md:w-[768px]',
                  viewport === 'mobile' && 'w-full md:w-[390px]'
                )}
              >
                <iframe
                  id="previewFrame"
                  ref={iframeRef}
                  src={targetUrl}
                  title={`${currentItem.name} 设计系统完整预览`}
                  className="block h-full w-full border-0 bg-background"
                />
                <TocRail
                  sections={sections}
                  activeSectionId={activeSectionId}
                  open={tocOpen}
                  onToggle={() => setTocOpen((prev) => !prev)}
                  onClose={() => setTocOpen(false)}
                  onSelectSection={handleSelectSection}
                />
              </div>
            </div>
          ) : (
            <div id="previewMissing" className="flex h-full w-full items-center justify-center p-6">
              <div className="flex w-full max-w-[420px] flex-col items-start gap-3 rounded-lg border border-border bg-card p-6">
                <h2 className="m-0 text-base font-semibold text-foreground">暂无可用预览页面</h2>
                <p className="m-0 text-[13px] text-card-foreground">
                  当前条目的预览资源缺失，您可以直接查看原始规范文档。
                </p>
                <Button id="btnMissingToDoc" onClick={() => setView('doc')}>
                  查看规范文档
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
