import { useEffect, useMemo, useRef, useState } from 'react';
import { DocViewer } from '@/components/DocViewer';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { Button } from '@/components/ui/button';
import { Gallery, Palette } from '@/components/Gallery';
import { Stage, type Experience } from '@/components/Stage';
import { Composer } from '@/components/Composer';
import { recommend } from '@/lib/recommend';
import { Recommend } from '@/components/Recommend';
import type { PromptMode, PromptTheme } from '@/lib/prompts';
import { Columns2, FolderPlus, Maximize, Minimize, PanelsTopLeft, Blend, Palette as Paint, X } from 'lucide-react';
import { facets, indexItem, loadSettings, searchTerms, sectionFor, settingsKey, type Facets } from '@/lib/catalog';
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

const saved = loadSettings();
const titles: Record<FilterMode, string> = {
  all: '设计画廊',
  brand: '品牌',
  style: '风格',
  layout: '布局',
  recent: '最近浏览',
  favorites: '我的收藏',
};

export function App() {
  const [data, setData] = useState(initialData);
  const validKey = (key: string) =>
    data.brands.some((i) => 'brands:' + i.id === key) || data.styles.some((i) => 'styles:' + i.id === key);
  const [activeKey, setActiveKey] = useState(
    (validKey(saved.activeKey) && saved.activeKey) ||
      (data.brands[0] ? 'brands:' + data.brands[0].id : 'styles:' + data.styles[0]?.id),
  );
  const [gallery, setGallery] = useState(!validKey(saved.activeKey));
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [criteria, setCriteria] = useState<Facets>({});
  const [recent, setRecent] = useState(() => saved.recent.filter(validKey));
  // Freeze the visible order for this visit so arrow keys can traverse recent items.
  const [recentOrder, setRecentOrder] = useState(recent);
  const [groups, setGroups] = useState(saved.groups);
  const [group, setGroup] = useState('');
  const [view, setView] = useState<ViewMode>('preview');
  const [experience, setExperience] = useState<Experience>('original');
  const [theme, setTheme] = useState<ThemeMode>(saved.theme);
  const [viewport, setViewport] = useState<ViewportMode>(saved.viewport);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [tocOpen, setTocOpen] = useState(saved.tocOpen);
  const [smallToc, setSmallToc] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const wide = windowWidth >= 768;
  const [sectionTitle, setSectionTitle] = useState(saved.sectionTitle);
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);

  const [partnerKey, setPartner] = useState('');
  const [pinned, pin] = useState('');
  const [compose, setCompose] = useState<PromptMode | null>(null);
  const [recommendOpen, setRecommendOpen] = useState(false);
  const [brief, setBrief] = useState('');
  const [selection, setSelection] = useState<{
    brief: string;
    layout?: UnifiedItem;
    keys: string[];
    theme: PromptTheme;
  }>();
  const [immersive, setImmersive] = useState(false);
  const [notice, setNotice] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const groupDialog = useRef<HTMLDialogElement>(null);
  const galleryScroll = useRef(0);
  const feedback = useRef<number>(0);
  const allItems = useMemo<UnifiedItem[]>(
    () => [
      ...data.brands.map((item) => ({ ...item, kind: 'brand' as const, key: 'brands:' + item.id })),
      ...data.styles.map((item) => ({ ...item, kind: 'style' as const, key: 'styles:' + item.id })),
    ],
    [data],
  );
  const catalog = useMemo(() => new Map(allItems.map((i) => [i.key, indexItem(i)])), [allItems]);
  const currentItem = allItems.find((i) => i.key === activeKey) || allItems[0];
  const partner = allItems.find((i) => i.key === partnerKey && i !== currentItem);
  const section = currentItem ? sectionFor(currentItem, sectionTitle) : '';
  const product = currentItem && sectionFor(currentItem, '产品界面示例');
  const temporaryToc =
    !wide || windowWidth - (sidebarCollapsed ? 0 : 260) < 820 || !!partner || viewport !== 'desktop';
  const showToc = temporaryToc ? smallToc : tocOpen;
  const toggleToc = () => (temporaryToc ? setSmallToc((v) => !v) : setTocOpen((v) => !v));
  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);
  const groupNames = [...new Set(favorites.map((k) => groups[k]).filter(Boolean))].sort();
  const filteredItems = useMemo(() => {
    const terms = searchTerms(search);
    const result = allItems.filter((item) => {
      if (filter === 'brand' && item.kind !== 'brand') return false;
      if (filter === 'style' && (item.kind !== 'style' || item.referenceRole === 'layout')) return false;
      if (filter === 'layout' && item.referenceRole !== 'layout') return false;
      if (filter === 'favorites' && (!favoriteSet.has(item.key) || (group && groups[item.key] !== group)))
        return false;
      if (filter === 'recent' && !recentOrder.includes(item.key)) return false;
      const { text, tags } = catalog.get(item.key)!;
      return (
        terms.every((variants) => variants.some((t) => text.includes(t))) &&
        Object.values(criteria).every((v) => !v || tags.includes(v))
      );
    });
    return filter === 'recent'
      ? result.sort((a, b) => recentOrder.indexOf(a.key) - recentOrder.indexOf(b.key))
      : result;
  }, [allItems, filter, search, criteria, favoriteSet, catalog, group, groups, recentOrder]);

  useEffect(() => {
    if (!gallery && currentItem)
      setRecent((last) =>
        [...new Set([currentItem.key, ...(partner ? [partner.key] : []), ...last])].slice(0, 10),
      );
  }, [gallery, currentItem, partner]);
  useEffect(() => {
    try {
      localStorage.setItem(
        settingsKey,
        JSON.stringify({
          activeKey: recent.length ? activeKey : '',
          recent,
          theme,
          viewport,
          tocOpen,
          sectionTitle,
          groups,
        }),
      );
    } catch {
      /* local storage can be disabled */
    }
  }, [activeKey, recent, theme, viewport, tocOpen, sectionTitle, groups]);
  useEffect(() => {
    if (group && !favorites.some((key) => groups[key] === group)) setGroup('');
  }, [favorites, groups, group]);
  useEffect(() => {
    const resize = () => {
      setWindowWidth(window.innerWidth);
      setSmallToc(false);
      if (innerWidth >= 768) setDrawerOpen(false);
    };
    const full = () => setImmersive(!!document.fullscreenElement);
    window.addEventListener('resize', resize);
    document.addEventListener('fullscreenchange', full);
    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('fullscreenchange', full);
    };
  }, []);
  useEffect(() => {
    galleryScroll.current = 0;
    document.getElementById('gallery')?.scrollTo(0, 0);
  }, [filter, criteria, search, group]);
  useEffect(() => {
    setSmallToc(false);
    setPaletteOpen(false);
  }, [viewport, partnerKey, experience, view, gallery]);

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
              item.id === currentItem.id ? { ...item, previewLight: '', previewDark: '' } : item,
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

  function select(key: string) {
    if (pinned && key !== pinned) {
      setActiveKey(pinned);
      setPartner(key);
      setView('preview');
    } else {
      if (key === partnerKey) setPartner(activeKey);
      setActiveKey(key);
    }
    pin('');
    if (!selection?.keys.includes(key)) setSelection(undefined);
    setGallery(false);
    setDrawerOpen(false);
    setSmallToc(false);

    setNotice('');
  }
  function browse(open: boolean) {
    if (open && filter === 'recent') setRecentOrder(recent);
    setGallery(open);
    setDrawerOpen(false);
    setPartner('');
    pin('');
    setView('preview');
  }
  function reset() {
    setSearch('');
    setCriteria({});
    setFilter('all');
    setGroup('');
  }
  function jump(id: string) {
    if (!id || id === section) {
      for (const frame of document.querySelectorAll<HTMLIFrameElement>('#previewFrame,#compareFrame')) {
        if (!id) frame.src = frame.src.split('#')[0];
        else if (frame.src.includes('#')) frame.src = frame.src;
      }
    }
    setSectionTitle(currentItem.sections?.find((s) => s.id === id)?.title || '');
    if (temporaryToc) setSmallToc(false);
  }
  function focusSearch() {
    setSidebarCollapsed(false);
    if (!wide) setDrawerOpen(true);
    requestAnimationFrame(() => document.querySelector<HTMLInputElement>('#sidebarSearch')?.select());
  }
  function exitImmersive() {
    if (document.fullscreenElement) void document.exitFullscreen();
    setImmersive(false);
  }
  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.isComposing ||
        event.defaultPrevented ||
        document.querySelector('dialog[open]')
      )
        return;
      if (event.key === 'Escape') {
        if (immersive) exitImmersive();
        else if (drawerOpen) {
          setDrawerOpen(false);
          document.getElementById('btnMenu')?.focus();
        } else if (paletteOpen) setPaletteOpen(false);
        else if (pinned) pin('');
        return;
      }
      if ((event.target as HTMLElement)?.closest('input, select, textarea, [contenteditable]') || immersive)
        return;
      if (event.key === '/') {
        event.preventDefault();
        focusSearch();
      }
      if (event.key.toLowerCase() === 'f' && !event.repeat) {
        const target = (event.target as HTMLElement)?.closest<HTMLElement>('[data-item],[data-key]');
        const key = target?.dataset.item || target?.dataset.key || (!gallery && activeKey);
        if (key) toggleFavorite(key);
      }
    };
    document.addEventListener('keydown', keys);
    return () => document.removeEventListener('keydown', keys);
  });
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice('已复制 ' + value);
      clearTimeout(feedback.current);
      feedback.current = window.setTimeout(() => {
        setNotice('');
      }, 1800);
    } catch {
      window.prompt('剪贴板权限受限，请手动复制', value);
    }
  }
  function pickRecommendation(item: UnifiedItem, second?: UnifiedItem, adopt = false, layout?: UnifiedItem) {
    setRecommendOpen(false);
    const choice = recommend(allItems, brief).theme;
    const implied: PromptTheme =
      choice === '双主题' ? 'dual' : choice === '深色' ? 'dark' : choice === '浅色' ? 'light' : 'inherit';
    if (implied === 'light' || implied === 'dark') setTheme(implied);
    setSelection({ brief, layout, theme: implied, keys: second ? [item.key, second.key] : [item.key] });
    setActiveKey(item.key);
    setPartner(second?.key || '');
    setGallery(false);
    setDrawerOpen(false);
    setExperience('original');
    setView('preview');
    setSectionTitle('');
    if (adopt) setCompose('new');
  }
  const selected = selection?.keys.includes(activeKey) ? selection : undefined;
  const promptTheme: PromptTheme = selected?.theme ?? (currentItem?.previewDark ? theme : 'inherit');
  const sampleScene = {
    original: criteria.场景 || '',
    shop: '商城首页',
    admin: '订单管理后台',
    monitor: '服务器监控面板',
  }[experience];
  const isEmptyStyles = filter === 'style' && !data.styles.length;
  const original = experience === 'original';
  const hasFilters = Object.values(criteria).some(Boolean) || !!group;
  const visual = (theme === 'dark' && currentItem?.darkVisual) || currentItem?.visual;
  return (
    <div id="appShell" className="relative flex h-dvh w-full overflow-hidden bg-background text-foreground">
      {!immersive && (
        <Sidebar
          items={filteredItems}
          activeKey={currentItem?.key || ''}
          search={search}
          filter={filter}
          count={allItems.length}
          gallery={gallery}
          onGallery={browse}
          criteria={hasFilters}
          reset={reset}
          favoritesCount={allItems.filter((i) => favoriteSet.has(i.key)).length}
          isFavorite={(key) => favoriteSet.has(key)}
          drawerOpen={drawerOpen}
          collapsed={sidebarCollapsed}
          onSelectItem={select}
          onSearchChange={setSearch}
          onFilterChange={(value) => {
            if (value === 'recent') setRecentOrder(recent);
            setFilter(value);
            setGroup('');
            if (!wide && gallery) setDrawerOpen(false);
          }}
          onToggleFavorite={toggleFavorite}
          onCloseDrawer={() => setDrawerOpen(false)}
          onCollapse={() => setSidebarCollapsed(true)}
          onStepItem={(delta) => {
            const index = filteredItems.findIndex((i) => i.key === activeKey);
            const next =
              filteredItems[index < 0 ? 0 : (index + delta + filteredItems.length) % filteredItems.length];
            if (next) select(next.key);
          }}
        >
          {filter === 'favorites' && groupNames.length > 0 && (
            <label>
              分组
              <select id="favoriteGroup" value={group} onChange={(e) => setGroup(e.target.value)}>
                <option value="">全部收藏</option>
                {groupNames.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
          )}
          {(Object.keys(facets) as (keyof Facets)[]).map((key) => (
            <label key={key} className="facet" data-active={!!criteria[key]}>
              {key}
              <select
                value={criteria[key] || ''}
                onChange={(e) => setCriteria({ ...criteria, [key]: e.target.value })}
              >
                <option value="">不限</option>
                {facets[key].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          ))}
          {hasFilters && (
            <button
              className="tool"
              onClick={() => {
                setCriteria({});
                setGroup('');
              }}
            >
              重置筛选
            </button>
          )}
        </Sidebar>
      )}

      <main className="flex h-full min-w-0 flex-1 flex-col bg-background" inert={drawerOpen}>
        {gallery && !isEmptyStyles ? (
          <Gallery
            onRecommend={() => setRecommendOpen(true)}
            items={filteredItems}
            favorites={favoriteSet}
            toggle={toggleFavorite}
            select={select}
            copy={copy}
            scene={criteria.场景}
            setScene={(v) => setCriteria({ ...criteria, 场景: v })}
            pinned={allItems.find((i) => i.key === pinned)}
            pin={(key) => (pinned && key && key !== pinned ? select(key) : pin(pinned === key ? '' : key))}
            collapsed={sidebarCollapsed}
            openMenu={() => (wide ? setSidebarCollapsed(false) : setDrawerOpen(true))}
            scroll={galleryScroll}
            reset={reset}
            title={titles[filter]}
          />
        ) : (
          <>
            {!immersive && (
              <Topbar
                title={isEmptyStyles ? '风格' : currentItem?.name || 'Design Preview'}
                icon={!isEmptyStyles ? currentItem?.icon : undefined}
                layout={currentItem?.referenceRole === 'layout'}
                onGallery={() => browse(true)}
                catalog={currentItem?.kind === 'style' ? 'styles' : 'brands'}
                view={view}
                theme={theme}
                viewport={viewport}
                hasControls={!isEmptyStyles && Boolean(currentItem)}
                hasDualTheme={Boolean(currentItem?.previewDark || partner?.previewDark)}
                hasToc={original && !!currentItem?.sections?.length}
                tocOpen={showToc}
                isFavorite={favoriteSet.has(activeKey)}
                drawerOpen={drawerOpen}
                sidebarCollapsed={sidebarCollapsed}
                onToggleDrawer={() => setDrawerOpen(!drawerOpen)}
                onExpandSidebar={() => setSidebarCollapsed(false)}
                onToggleFavorite={() => toggleFavorite(activeKey)}
                onCopyPrompt={() => setCompose('reference')}
                onToggleToc={toggleToc}
                onViewChange={setView}
                onThemeChange={(value) => {
                  setTheme(value);
                  if (selected) setSelection({ ...selected, theme: value });
                }}
                onViewportChange={setViewport}
              />
            )}
            {currentItem && !isEmptyStyles && !immersive && (
              <div className="action-strip">
                {view === 'preview' && (
                  <>
                    <select
                      aria-label="切换业务样板"
                      id="experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value as Experience)}
                    >
                      <option value="original">原始预览</option>
                      <optgroup label="统一业务样板 · 模拟数据">
                        <option value="shop">商城首页</option>
                        <option value="admin">管理后台</option>
                        <option value="monitor">监控面板</option>
                      </optgroup>
                    </select>
                    {original && product && (
                      <button
                        className="tool"
                        aria-label="产品示例"
                        id="productJump"
                        onClick={() => jump(product)}
                      >
                        <PanelsTopLeft />
                        <span>产品示例</span>
                      </button>
                    )}
                    {!original && (
                      <small className="hidden lg:inline text-muted-foreground">样板 · 模拟数据</small>
                    )}
                    <button
                      className="tool"
                      aria-label={partner ? '结束双栏对比' : '双栏对比'}
                      id="compare"
                      aria-pressed={!!partner}
                      onClick={() => {
                        setPartner(
                          partner
                            ? ''
                            : recent.find((key) => key !== activeKey) ||
                                allItems.find((i) => i.key !== activeKey)?.key ||
                                '',
                        );
                      }}
                    >
                      <Columns2 />
                      <span>{partner ? '结束对比' : '对比'}</span>
                    </button>
                  </>
                )}
                <button id="openComposer" className="tool" onClick={() => setCompose('new')}>
                  <Blend />
                  组合选型
                </button>
                <button
                  className="tool ml-auto"
                  aria-label="收藏分组"
                  id="groupItem"
                  onClick={() => groupDialog.current?.showModal()}
                  title="收藏并分组"
                >
                  <FolderPlus />
                  <span>{(favoriteSet.has(activeKey) && groups[activeKey]) || '收藏分组'}</span>
                </button>
                {visual && (
                  <button
                    id="paletteToggle"
                    aria-label="色板"
                    className="tool"
                    aria-pressed={paletteOpen}
                    onClick={() => setPaletteOpen((v) => !v)}
                  >
                    <Paint />
                    <span>色板</span>
                  </button>
                )}
                {view === 'preview' && (
                  <button
                    id="immersive"
                    className="tool"
                    aria-label="沉浸预览"
                    title="沉浸预览 · Esc 退出"
                    onClick={() => {
                      setImmersive(true);
                      void document
                        .getElementById('appShell')
                        ?.requestFullscreen?.()
                        .catch(() => {});
                    }}
                  >
                    <Maximize />
                  </button>
                )}
              </div>
            )}
            {paletteOpen && !immersive && (
              <div className="palette-row">
                <span>点击复制 HEX</span>
                <Palette colors={visual?.colors} copy={copy} />
                <button className="tool" aria-label="关闭色板" onClick={() => setPaletteOpen(false)}>
                  <X />
                </button>
              </div>
            )}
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
              ) : currentItem.previewLight || !original ? (
                <Stage
                  item={currentItem}
                  partner={partner}
                  items={allItems}
                  theme={theme}
                  section={sectionTitle}
                  viewport={wide ? viewport : 'desktop'}
                  toc={showToc}
                  toggleToc={toggleToc}
                  jump={jump}
                  immersive={immersive}
                  experience={experience}
                  select={select}
                  setPartner={setPartner}
                  swap={() => partner && select(partner.key)}
                />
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

            {immersive && (
              <button className="tool immersive-exit" aria-label="退出沉浸预览" onClick={exitImmersive}>
                <Minimize />
              </button>
            )}
          </>
        )}
      </main>
      {notice && (
        <div className="notice" role="status">
          {notice}
        </div>
      )}
      {recommendOpen && (
        <Recommend
          items={allItems}
          brief={brief}
          setBrief={setBrief}
          onClose={() => setRecommendOpen(false)}
          onPreview={(item) => pickRecommendation(item)}
          onCompare={(a, b) => pickRecommendation(a, b)}
          onAdopt={(item, layout) => pickRecommendation(item, undefined, true, layout)}
        />
      )}
      {compose && (
        <Composer
          items={allItems}
          current={currentItem}
          partner={partner}
          initialMode={compose}
          theme={promptTheme}
          scene={selected && original ? '' : sampleScene}
          brief={selected?.brief}
          suggestedLayout={selected?.layout}
          onClose={() => setCompose(null)}
        />
      )}
      <dialog
        id="groupDialog"
        className="group-dialog"
        ref={groupDialog}
        onCancel={() => groupDialog.current?.querySelector('form')?.reset()}
      >
        <form
          method="dialog"
          key={activeKey + groups[activeKey]}
          onSubmit={(e) => {
            const name = String(new FormData(e.currentTarget).get('name') || '').trim();
            if (!favoriteSet.has(activeKey)) toggleFavorite(activeKey);
            setGroups({ ...groups, [activeKey]: name });
          }}
        >
          <h2>收藏分组 · {currentItem?.name}</h2>
          <input
            name="name"
            list="existingGroups"
            aria-label="分组名称"
            placeholder="输入或选择分组，留空取消分组"
            maxLength={32}
            defaultValue={groups[activeKey] || ''}
          />
          <datalist id="existingGroups">
            {groupNames.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={(e) => {
                e.currentTarget.form?.reset();
                groupDialog.current?.close();
              }}
            >
              取消
            </Button>
            <Button type="submit">保存收藏</Button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
