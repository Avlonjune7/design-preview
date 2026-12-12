import type { UnifiedItem } from '@/types';

export const promptModes = {
  new: '新项目定调',
  reskin: '现有项目换肤',
  local: '局部借用',
  reference: '仅获取设计参考',
} as const;

export const promptThemes = {
  inherit: '跟随项目',
  light: '浅色',
  dark: '深色',
  dual: '深浅双主题',
} as const;

export const promptDensities = {
  inherit: '跟随项目',
  compact: '紧凑',
  balanced: '适中',
  spacious: '宽松',
} as const;

export const promptFrameworks = {
  inherit: '跟随项目',
  react: 'React · shadcn/ui',
  vue: 'Vue · shadcn-vue',
} as const;

export type PromptMode = keyof typeof promptModes;
export type PromptTheme = keyof typeof promptThemes;

export interface PromptOptions {
  mode: PromptMode;
  reference?: UnifiedItem;
  primary?: UnifiedItem;
  layout?: UnifiedItem;
  local?: UnifiedItem;
  layoutScope?: string;
  localScope?: string;
  scene?: string;
  brief?: string;
  theme: PromptTheme;
  density: keyof typeof promptDensities;
  framework: keyof typeof promptFrameworks;
  reuseRepresentative?: boolean;
}

export type PromptErrors = Partial<
  Record<'primary' | 'reference' | 'local' | 'layout-scope' | 'local-scope', string>
>;

function describeReference(item: UnifiedItem) {
  const label = item.referenceRole === 'layout' ? '布局参考' : item.kind === 'brand' ? '品牌蓝本' : '风格蓝本';
  const fallbackPath = item.kind === 'brand' ? `brands/${item.id}/DESIGN.md` : `styles/${item.id}.md`;
  return `${label}「${item.name}」（me-ui: ${item.skillDocPath || fallbackPath}）`;
}

function relevantReferences(options: PromptOptions) {
  const primary =
    options.mode !== 'local' && options.primary?.referenceRole !== 'layout' ? options.primary : undefined;
  const local =
    options.local?.referenceRole !== 'layout' && options.local?.key !== primary?.key ? options.local : undefined;
  const layout = options.layout?.referenceRole === 'layout' ? options.layout : undefined;
  return { primary, local, layout };
}

export function validatePrompt(options: PromptOptions): PromptErrors {
  if (options.mode === 'reference') return options.reference ? {} : { reference: '请选择要查看的设计参考。' };

  const { primary, local, layout } = relevantReferences(options);
  const errors: PromptErrors = {};
  if (options.mode === 'local') {
    if (!local && !layout) errors.local = '请选择局部参考或布局参考。';
  } else if (!primary && !layout) {
    errors.primary = '请选择一个主参考，或单独选用布局参考。';
  }
  if (layout && !options.layoutScope?.trim()) errors['layout-scope'] = '请填写布局应用的页面或区域。';
  if (local && !options.localScope?.trim()) errors['local-scope'] = '请填写借用的细节与应用范围。';
  return errors;
}

function formatContext(options: PromptOptions, includeDefaults: boolean) {
  const parts = [
    options.scene?.trim() ? `使用场景为「${options.scene.trim()}」` : '',
    includeDefaults || options.theme !== 'inherit' ? `主题${promptThemes[options.theme]}` : '',
    includeDefaults || options.density !== 'inherit' ? `信息密度${promptDensities[options.density]}` : '',
    includeDefaults || options.framework !== 'inherit'
      ? `组件体系${options.framework === 'inherit' ? '跟随项目' : `采用 ${promptFrameworks[options.framework]}`}`
      : '',
  ].filter(Boolean);
  return parts.length ? `${parts.join('，')}。` : '';
}

export function buildPrompt(options: PromptOptions): string {
  const { mode } = options;
  const brief = options.brief?.trim() ? `补充要求为「${options.brief.trim()}」。` : '';
  if (mode === 'reference') {
    if (!options.reference) return '';
    return [
      `请用 $me-ui 查阅${describeReference(options.reference)}，简要给出可用的设计要点和适用范围。仅提供参考，不改项目。`,
      formatContext(options, false),
      brief,
    ]
      .filter(Boolean)
      .join('\n');
  }

  const { primary, layout, local } = relevantReferences(options);
  if (!primary && !layout && !local) return '';

  const existingProject =
    mode !== 'new'
      ? '先检查项目根 AGENTS.md、DESIGN.md、现有代表页、主题语义 Token 与组件体系。发现设计规范与本次目标冲突时，在方案中列出范围、影响及待确认项。'
      : '';
  const layoutOnly =
    layout && !primary && mode !== 'local'
      ? '本次仅引入布局参考。项目已有主参考时继续沿用，尚未确定时将主参考列为待确认项。'
      : '';
  const bounds =
    mode === 'local'
      ? '仅借用所列页面或组件的指定设计。保持项目现有主参考、全局样式、根 DESIGN.md、共享 Token 和公共组件默认行为。主题、密度和组件体系偏好仅在指定区域内核对。'
      : '列出使用场景、页面和组件范围、主题及密度约束、验收条件与待确认项。涉及既有页面时说明影响范围与回退办法。';
  const reuse = options.reuseRepresentative
    ? '已有批准代表页时，先核验版本、场景和范围一致。同版可复用，无需重复确认。条件不符时按 $me-ui 提交新的代表页确认。'
    : '按 $me-ui 需要确认代表页时，在后续实施阶段先产出代表页单文件 HTML 并提交确认。';
  return [
    `$0-plan 请结合 $me-ui 制定「${promptModes[mode]}」方案。本次只写方案，方案落盘即停。保持代码、预览与根 DESIGN.md 原状。`,
    existingProject,
    primary ? `将${describeReference(primary)}作为唯一主参考。` : '',
    layout
      ? `采用${describeReference(layout)}的空间结构与内容排布，仅用于「${options.layoutScope?.trim() || '请填写页面或区域'}」。`
      : '',
    layoutOnly,
    local
      ? `局部借用${describeReference(local)}。借用范围及细节为「${options.localScope?.trim() || '请填写组件或区域与借用细节'}」。`
      : '',
    formatContext(options, true),
    brief,
    bounds,
    `代表页 HTML、Token 落地及代码变更留待后续实施。新建或修改项目根 DESIGN.md 须另行取得明确授权。${reuse}`,
  ]
    .filter(Boolean)
    .join('\n\n');
}
