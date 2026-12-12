import type { UnifiedItem, ThemeMode, ViewportMode } from '@/types';

import index from '@/selection/selection.json';
const profiles = new Map(index.map((row) => [row.key, row]));
export const facets = {
  场景: ['管理后台', '商城', '官网', '监控', 'SaaS', '博客'],
  风格: ['极简', '科技', '商务', '活泼', '复古', '奢华'],
  密度: ['紧凑', '适中', '宽松'],
  配色: ['黑白', '蓝色', '紫色', '暖色', '多彩'],
  主题: ['双主题', '单主题'],
};
export type Facets = Partial<Record<keyof typeof facets, string>>;

export function indexItem(item: UnifiedItem) {
  const raw = [item.name, item.id, item.group, ...(item.keywords || [])].join(' ');
  const profile = profiles.get(item.key);
  const tags = profile
    ? [...profile.scenes, ...profile.traits, ...profile.strengths, profile.density, ...profile.themes]
    : [];
  tags.push(item.previewDark ? '双主题' : '单主题');
  const hues = new Set<number>();
  for (const color of item.visual?.colors.slice(0, 6) || []) {
    const [r, g, b] = color
      .slice(1)
      .match(/../g)!
      .map((x) => parseInt(x, 16));
    const max = Math.max(r, g, b),
      delta = max - Math.min(r, g, b);
    if (delta < 38) continue;
    const hue =
      ((max === r ? (g - b) / delta : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4) * 60 + 360) % 360;
    hues.add(Math.round(hue / 60) % 6);
    if (hue >= 180 && hue < 245) tags.push('蓝色');
    if (hue >= 245 && hue < 315) tags.push('紫色');
    if (hue < 65 || hue >= 315) tags.push('暖色');
  }
  if (!hues.size || raw.includes('黑白')) tags.push('黑白');
  if (hues.size >= 3 || /彩色|多彩/.test(raw)) tags.push('多彩');
  const role = item.referenceRole === 'layout' ? '布局' : item.kind === 'brand' ? '品牌' : '风格 流派';
  return { tags, text: [raw, role, ...tags].join(' ').toLowerCase() };
}

export function searchTerms(query: string) {
  const synonyms = [
    ['商城', '电商', '商店', '购物', '网店'],
    ['后台管理', '管理面板', '管理后台', '后台', 'admin'],
    ['暗色', '暗黑', '深色', '夜间'],
    ['服务器监控', '监控后台', '监控'],
    ['订阅商城', '订阅'],
    ['仪表板', 'dashboard', '仪表盘'],
  ];
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .map((q) => (q === 'ai' ? ['ai应用', '人工智能'] : synonyms.find((group) => group.includes(q)) || [q]));
}

// Section ids vary by demo. Even "example" denotes different subjects across brands.
export function sectionFor(item: UnifiedItem, title: string) {
  return item.sections?.find((s) => s.title === title)?.id || '';
}

export type Preferences = {
  activeKey: string;
  recent: string[];
  theme: ThemeMode;
  viewport: ViewportMode;
  tocOpen: boolean;
  sectionTitle: string;
  groups: Record<string, string>;
};

export const settingsKey = 'design-preview:workspace:v1';
export function loadSettings(): Preferences {
  let saved: Partial<Preferences> = {};
  try {
    saved = JSON.parse(localStorage.getItem(settingsKey) || '{}') || {};
  } catch {
    /* private mode */
  }
  return {
    activeKey: typeof saved.activeKey === 'string' ? saved.activeKey : '',
    sectionTitle: typeof saved.sectionTitle === 'string' ? saved.sectionTitle : '',
    theme: saved.theme === 'dark' ? 'dark' : 'light',
    viewport: saved.viewport === 'tablet' || saved.viewport === 'mobile' ? saved.viewport : 'desktop',
    tocOpen: typeof saved.tocOpen === 'boolean' ? saved.tocOpen : true,
    recent: Array.isArray(saved.recent) ? saved.recent.filter((x) => typeof x === 'string').slice(0, 10) : [],
    groups: Object.fromEntries(
      Object.entries(saved.groups || {}).filter(([, v]) => typeof v === 'string' && v.length <= 32),
    ) as Record<string, string>,
  };
}
