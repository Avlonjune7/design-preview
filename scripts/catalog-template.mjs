import fs from 'node:fs';
import path from 'node:path';

function readBlueprint(filename) {
  const html = fs.readFileSync(new URL(`../assets/showcase/stripe/${filename}`, import.meta.url), 'utf8');
  const sections = Array.from(html.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g), ([, attributes, content]) => ({
    id: attributes.match(/\bid="([^"]+)"/)?.[1] ?? 'product',
    title: content.match(/<h2\b[^>]*>([^<]+)<\/h2>/)?.[1],
  }));
  if (sections.length !== 10 || sections.some(({ title }) => !title)) {
    throw new Error(`Stripe 展示蓝本应包含 10 个具名章节：${filename}`);
  }
  return sections;
}

const lightBlueprint = readBlueprint('stripe.html');
const darkBlueprint = readBlueprint('stripe-dark.html');

const headingLabels = {
  palette: '色彩系统',
  typography: '排版阶梯',
  responsive: '响应式规则',
  product: '产品界面示例',
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function cssValue(value, fallback) {
  return typeof value === 'string' && value.trim() && !/[;{}<>]|url\s*\(|@import/i.test(value)
    ? value.trim() : fallback;
}

const tailwindTypeSizes = {
  xs: '.75rem', sm: '.875rem', base: '1rem', lg: '1.125rem', xl: '1.25rem',
  '2xl': '1.5rem', '3xl': '1.875rem', '4xl': '2.25rem', '5xl': '3rem',
  '6xl': '3.75rem', '7xl': '4.5rem', '8xl': '6rem', '9xl': '8rem',
};

const tailwindWeights = {
  thin: '100', extralight: '200', light: '300', normal: '400', medium: '500',
  semibold: '600', bold: '700', extrabold: '800', black: '900',
};

const tailwindRadii = {
  none: '0px', sm: '.125rem', DEFAULT: '.25rem', md: '.375rem', lg: '.5rem',
  xl: '.75rem', '2xl': '1rem', '3xl': '1.5rem', full: '9999px',
};

function tailwindVariants(value, prefix, lengths) {
  const sizes = {};
  for (const token of value.split(/\s+/)) {
    const match = token.match(new RegExp(`^(?:(md|lg):)?${prefix}(?:-(.+))?$`));
    if (!match) continue;
    const [, variant = 'base', raw = 'DEFAULT'] = match;
    const size = lengths(raw);
    if (size) sizes[variant] = size;
  }
  return sizes;
}

function cssLength(value) {
  return /^(?:\d+(?:\.\d+)?(?:px|rem|em|%)|0)$/.test(value);
}

function arbitraryLength(token) {
  const value = token.match(/^\[([^\]]+)\]$/)?.[1] ?? '';
  return cssLength(value) || /^clamp\([\d.,\s]+(?:rem|em|px|vw)[\d.,\srempxvw]*\)$/.test(value)
    ? value : '';
}

function typographyValue(value) {
  const text = String(value);
  const [size, weight, lineHeight, tracking] = text.split(/\s*\/\s*/);
  const sizes = /^\d+(?:\.\d+)?(?:px|rem|em)$/.test(size)
    ? { base: size } : tailwindVariants(text, 'text', (raw) => tailwindTypeSizes[raw] || arbitraryLength(raw));
  const namedWeight = text.match(/(?:^|\s)font-([a-z]+)(?:\s|$)/)?.[1];
  const namedLeading = text.match(/(?:^|\s)leading-\[([\d.]+)\](?:\s|$)/)?.[1];
  const trackingValue = { tight: '-.025em', wider: '.05em', widest: '.1em' };
  const namedTracking = text.match(/(?:^|\s)tracking-(tight|wider|widest)(?:\s|$)/)?.[1];
  return {
    sizes,
    weight: /^(?:[1-9]\d{2}|normal|bold)$/.test(weight) ? weight : tailwindWeights[namedWeight],
    lineHeight: /^\d+(?:\.\d+)?(?:px|rem|em|%)?$/.test(lineHeight) ? lineHeight : namedLeading,
    tracking: /^(?:normal|0|-?\d+(?:\.\d+)?(?:px|rem|em))$/.test(tracking) ? tracking : trackingValue[namedTracking],
  };
}

function sampleVariables(sizes, fallback) {
  const base = sizes.base || fallback;
  const medium = sizes.md || base;
  return `--sample-base:${base};--sample-md:${medium};--sample-lg:${sizes.lg || medium}`;
}

function renderTypography(typeScale, headingFont, bodyFont) {
  const rows = typeScale.map(({ name, value }) => {
    const sample = typographyValue(value);
    const family = /hero|display|headline|title|heading|h[1-6]\b/i.test(name) ? 'display' : 'body';
    const declarations = [
      `font-family:var(--font-${family})`,
      sampleVariables(sample.sizes, family === 'display' ? '2rem' : '1rem'),
      sample.weight && `font-weight:${sample.weight}`,
      sample.lineHeight && `line-height:${sample.lineHeight}`,
      sample.tracking && `letter-spacing:${sample.tracking}`,
    ].filter(Boolean).join(';');
    return `<div class="type-row"><div><strong>${escapeHtml(name)}</strong><code>${escapeHtml(value)}</code></div><span class="type-sample" style="${escapeHtml(declarations)}">${family === 'display' ? '让标题先被读到' : '清晰呈现界面内容'}</span></div>`;
  });
  return `
    <dl class="font-list"><div><dt>标题字体</dt><dd>${escapeHtml(headingFont)}</dd></div><div><dt>正文字体</dt><dd>${escapeHtml(bodyFont)}</dd></div></dl>
    ${rows.join('\n    ') || '<p class="section-sub">资料提供了字体角色。下方以模板字号演示主要层级。</p><div class="type-row"><strong>章节标题</strong><span class="type-display">让标题先被读到</span></div><div class="type-row"><strong>界面正文</strong><span>清晰呈现界面内容。</span></div>'}`;
}

function renderScale(items, type) {
  return `<ul class="scale-list">${items.map(({ name, value }) => {
    const text = String(value);
    const sizes = cssLength(text) ? { base: text } : type === 'radius'
      ? tailwindVariants(text, 'rounded', (raw) => tailwindRadii[raw] || arbitraryLength(raw))
      : tailwindVariants(text, '(?:p[xytrbl]?|gap)', (raw) => /^\d+(?:\.\d+)?$/.test(raw) ? `${Number(raw) * .25}rem` : '');
    const visual = Object.keys(sizes).length
      ? `<span class="scale-${type} sample-length" style="${sampleVariables(sizes, '0px')}" aria-hidden="true"></span>` : '';
    return `<li>${visual}<strong>${escapeHtml(name)}</strong><code>${escapeHtml(value)}</code></li>`;
  }).join('')}</ul>`;
}

const layoutSpacing = [
  { name: '窄屏容器', value: '20px' },
  { name: '中屏容器', value: '32px' },
  { name: '宽屏容器', value: '48px' },
];

function renderContent(tokens, fonts) {
  const { palette = [], spacing = [], radii = [], typeScale = [] } = tokens;
  const swatches = palette.length ? palette : [
    { name: '主色', value: tokens.primary },
    { name: '画布', value: tokens.canvas },
    { name: '表面', value: tokens.surface },
    { name: '正文', value: tokens.ink },
    { name: '分隔线', value: tokens.border },
  ].filter(({ value }) => value);
  const displayRadii = radii.length ? radii : [{ name: '基础圆角', value: tokens.radius ?? '0px（模板示例）' }];
  const shadow = cssValue(tokens.shadow, 'none');
  const inputRadius = cssValue(tokens.inputRadius ?? tokens.radius, '0px');

  return {
    palette: `<div class="palette-grid">${swatches.map(({ name, value }) => `
      <div class="swatch">
        <div class="chip" style="background:${escapeHtml(cssValue(value, 'transparent'))}" aria-hidden="true"></div>
        <div class="swatch-meta"><strong>${escapeHtml(name)}</strong><code>${escapeHtml(value)}</code></div>
      </div>`).join('')}</div>`,
    typography: renderTypography(typeScale, fonts.heading, fonts.body),
    buttons: `<div class="button-grid">
      <article class="card"><h3>主要操作</h3><a class="btn btn-primary" href="#product">查看界面</a></article>
      <article class="card"><h3>次要操作</h3><a class="btn btn-secondary" href="#cards">查看卡片</a></article>
      <article class="card"><h3>描边操作</h3><a class="btn btn-outline" href="#forms">查看表单</a></article>
      <article class="card"><h3>不可用</h3><button class="btn btn-primary" type="button" disabled>暂不可用</button></article>
    </div>`,
    cards: `<div class="card-grid">
      <article class="card"><h3>项目概览</h3><p>在同一表面呈现标题、正文与下一步操作。</p><a href="#product">打开界面示例</a></article>
      <article class="card card-muted"><h3>展示内容</h3><p>在次级表面容纳背景信息、说明或预览。</p><a href="#typography">查看文字层级</a></article>
      <article class="card card-feature"><h3>突出内容</h3><p>用强调色聚焦重点卡片。</p><a href="#palette">查看配色</a></article>
    </div>`,
    forms: `<div class="form-grid">
      <div class="field"><label for="project-name">项目名称</label><input id="project-name" value="离线设计示例"><small>在此练习编辑文本。</small></div>
      <div class="field"><label for="project-state">可见范围</label><select id="project-state"><option>仅自己</option><option>当前团队</option></select></div>
      <div class="field"><label for="note">备注</label><textarea id="note" rows="3" placeholder="填写简短说明"></textarea></div>
      <div class="field"><label for="template-version">模板版本</label><input id="template-version" value="预览版" disabled><small>圆角 <code>${escapeHtml(inputRadius)}</code></small></div>
    </div>`,
    spacing: `${spacing.length ? '' : '<p class="section-sub">模板容器在不同视口使用以下内边距。</p>'}${renderScale(spacing.length ? spacing : layoutSpacing, 'spacing')}`,
    radius: renderScale(displayRadii, 'radius'),
    elevation: `<div class="elevation-grid">
      <article class="card"><h3>描边表面</h3><code>box-shadow: none</code></article>
      <article class="card elevated"${tokens.blur ? ' data-blur' : ''}><h3>${shadow === 'none' ? '无阴影表面' : '阴影表面'}</h3><code>${escapeHtml(shadow)}</code></article>
    </div>`,
    responsive: `<p class="section-sub">以下断点用于本离线模板。可在不同窗口宽度下观察布局变化。</p>
    <table><thead><tr><th scope="col">视口</th><th scope="col">间距与布局</th></tr></thead>
      <tbody>
        <tr><th scope="row">宽屏 · ≥ 1025px</th><td>最大容器 1440px，水平内边距 48px。内容按网格可用宽度分列。</td></tr>
        <tr><th scope="row">中屏 · 721–1024px</th><td>水平内边距 32px，排版样本改为纵排。</td></tr>
        <tr><th scope="row">窄屏 · ≤ 720px</th><td>水平内边距 20px，主要卡片与表单单列。</td></tr>
      </tbody>
    </table>`,
    product: `<article class="product-demo" aria-label="产品界面示例">
      <header class="product-top"><strong>项目工作区</strong><a class="btn btn-primary" href="#project-name">编辑项目</a></header>
      <div class="product-body">
        <div><h3>界面概览</h3><p>将导航、卡片、正文和主操作组合到同一界面。</p></div>
        ${tokens.layoutMark ? `<figure class="layout-mark"><figcaption>布局示意</figcaption>${tokens.layoutMark}</figure>` : ''}
        <dl class="product-data"><div><dt>文件</dt><dd>3 份</dd></div><div><dt>访问范围</dt><dd>当前团队</dd></div></dl>
        <details><summary>展开示例备注</summary><p>这是由设计 Token 渲染的本地示例。</p></details>
      </div>
    </article>`,
  };
}

const commonCss = `
* { box-sizing: border-box; }
html { scroll-padding-top: 72px; background: var(--base-canvas); }
body { margin: 0; background: var(--canvas); color: var(--ink); font-family: var(--font-body); line-height: 1.55; overflow-wrap: anywhere; }
h1, h2, h3 { margin: 0; font-family: var(--font-display); line-height: 1.15; }
p { margin: 0; }
a { color: inherit; text-underline-offset: .2em; }
button, input, textarea, select { font: inherit; }
button:disabled, input:disabled { opacity: .58; cursor: not-allowed; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
img { max-width: 100%; height: auto; }
code { font: .875rem/1.45 ui-monospace, Consolas, monospace; }

.nav { position: sticky; top: 0; z-index: 2; background: var(--canvas); border-bottom: var(--edge); }
.nav-inner { display: flex; align-items: center; gap: 24px; min-height: 64px; max-width: 1440px; padding: 0 48px; margin: auto; }
.nav-brand { display: inline-flex; align-items: center; gap: 8px; min-width: 0; font-weight: 700; text-decoration: none; }
.nav-brand img { flex: none; }



.hero, section { padding: 96px 48px; max-width: 1440px; margin-inline: auto; }
.hero { background: var(--surface); color: var(--surface-ink); }
.hero[data-cover] { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); align-items: center; gap: clamp(24px, 5vw, 80px); }
.hero-content { min-width: 0; }
.hero h1 { font-size: clamp(32px, 8vw, var(--sample)); font-weight: var(--display-weight); letter-spacing: var(--tracking); text-transform: var(--headline-case); text-wrap: balance; }
.hero p { max-width: 68ch; margin-block: 24px; font-size: 1.1rem; }
.hero-cover { width: 100%; max-height: 440px; object-fit: contain; border: var(--edge); border-radius: var(--radius); }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
section { border-top: var(--edge); }
.section-eyebrow { font: 700 .875rem var(--font-body); letter-spacing: .08em; margin-bottom: 10px; }
.section-heading { margin-bottom: 24px; font-size: clamp(28px, 4.3vw, 50px); text-wrap: balance; }
.section-sub { margin-bottom: 20px; max-width: 68ch; }
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 42px; padding: 8px 16px; color: var(--ink); border: 1px solid transparent; border-radius: var(--button-radius); font-weight: 650; text-decoration: none; }
.btn-primary { background: var(--primary); color: var(--on-primary); }
.hero .btn-primary, .product-demo .btn-primary { color: var(--surface-on-primary); }
.hero .btn-secondary { color: var(--surface-on-secondary); }
.btn-secondary { background: var(--canvas); border: var(--edge); }
.btn-outline { background: transparent; border-color: var(--primary); }
.btn:not(:disabled):hover { text-decoration: underline; }
.palette-grid, .button-grid, .card-grid, .form-grid, .elevation-grid { display: grid; gap: 16px; }
.palette-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 158px), 1fr)); }
.button-grid, .card-grid, .form-grid, .elevation-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
.swatch { min-width: 0; overflow: hidden; border: var(--edge); border-radius: var(--radius); }
.chip { height: 84px; border-bottom: var(--edge); }
.swatch-meta { padding: 14px; }
.swatch-meta strong, .swatch-meta code, .type-row code { display: block; }
.font-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 14px; margin: 0 0 20px; }
.font-list dt, .product-data dt { font-weight: 650; }
.font-list dd, .product-data dd { margin: 3px 0 0; }
.type-row { display: grid; grid-template-columns: minmax(0, 240px) minmax(0, 1fr); gap: 24px; align-items: baseline; padding: 14px 0; border-top: var(--edge); }
.type-display { font-family: var(--font-display); font-size: 2rem; }
.card { min-width: 0; padding: clamp(16px, 3vw, 28px); border: var(--edge); border-radius: var(--radius); }
.card h3 { margin-bottom: 12px; }
.card p { margin-bottom: 16px; }
.card-muted, .elevated { background: var(--surface); color: var(--surface-ink); }
.card-feature { background: var(--primary); color: var(--on-primary); }
.card-feature h3 { text-decoration: underline var(--accent); text-underline-offset: .2em; }
.elevated { box-shadow: var(--shadow); }
.elevated[data-blur] { backdrop-filter: blur(12px); }
.field label { display: block; font-weight: 650; margin-bottom: 6px; }
.field input, .field textarea, .field select { display: block; width: 100%; color: var(--surface-ink); background: var(--surface); padding: 9px 12px; border: var(--edge); border-radius: var(--input-radius); min-height: 44px; }
.field textarea { resize: vertical; }
.field small { display: block; margin-top: 6px; }
input::placeholder, textarea::placeholder { color: var(--surface-muted); }
.field small, .font-list dd, .swatch-meta code, .type-row code, .scale-list code, .footer { color: var(--muted-ink); }
.scale-list { display: flex; flex-wrap: wrap; gap: 16px 26px; padding: 0; margin: 0; list-style: none; align-items: end; }
.scale-list li { display: grid; gap: 4px; max-width: 100%; min-width: 70px; }
.type-sample, .sample-length, .hero h1 { --sample: var(--sample-base); }
.type-sample { font-size: min(var(--sample), 10vw); }
.scale-spacing, .scale-radius { display: block; background: var(--primary); border: var(--edge); }
.scale-spacing { width: min(var(--sample), 140px); height: 18px; }
.scale-radius { width: 68px; height: 68px; border-radius: var(--sample); }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 12px; border-bottom: var(--edge); vertical-align: top; }
tbody th { width: 29%; }
.product-demo { border: var(--edge); border-radius: var(--radius); background: var(--surface); color: var(--surface-ink); }
.product-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; border-bottom: var(--edge); }
.product-body { padding: clamp(18px, 4vw, 32px); }
.product-body h3 { margin-bottom: 7px; }
.layout-mark { margin: 18px 0; }
.layout-mark svg { display: block; width: min(100%, 150px); height: auto; margin-top: 8px; }
.product-data { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 18px 0; gap: 12px; }
.product-data > div { border-top: var(--edge); padding-top: 8px; }
.product-body summary { cursor: pointer; width: fit-content; }
.product-body details p { margin-top: 8px; }
.footer { display: flex; align-items: center; justify-content: center; gap: 12px 20px; flex-wrap: wrap; padding: 30px 20px; border-top: var(--edge); text-align: center; font-size: .875rem; }
.footer a { color: var(--ink); }

@media (min-width: 768px) {
  .type-sample, .sample-length, .hero h1 { --sample: var(--sample-md); }
}
@media (min-width: 1024px) {
  .type-sample, .sample-length, .hero h1 { --sample: var(--sample-lg); }
}
@media (max-width: 1024px) {
  .nav-inner { padding-inline: 32px; }
  .hero, section { padding: 64px 32px; }
  .type-row { grid-template-columns: minmax(0, 1fr); gap: 6px; }
}
@media (max-width: 720px) {
  .nav-inner { padding: 7px 20px; }

  .hero, section { padding: 48px 20px; }
  .hero[data-cover], .button-grid, .card-grid, .form-grid, .elevation-grid { grid-template-columns: minmax(0, 1fr); }
  .hero p { margin-block: 16px; font-size: 1rem; }
  .section-heading { margin-bottom: 18px; }
  th, td { padding: 9px 6px; }
}
`;

export function renderPreview(meta, tokens, { dark = false, cover = '' } = {}) {
  const blueprint = dark ? darkBlueprint : lightBlueprint;
  const previewPath = dark ? meta.previewDark : meta.previewLight;
  const directory = path.posix.dirname(previewPath);
  const icon = path.posix.relative(directory, meta.icon);
  const headingFont = cssValue(tokens.headingFont, 'system-ui, sans-serif');
  const bodyFont = cssValue(tokens.bodyFont, 'system-ui, sans-serif');
  const usesInter = /(?:^|,)\s*['"]?Inter['"]?\s*(?=,|$)/i.test(`${headingFont},${bodyFont}`);
  const stripeAssets = path.posix.relative(directory, 'assets/showcase/stripe/stripe-assets');
  const fontFace = usesInter ? `@font-face { font-family: Inter; font-style: normal; font-weight: 100 900; font-display: swap; src: url("${stripeAssets}/inter-latin.woff2") format("woff2"); }` : '';
  const displayToken = tokens.typeScale?.find(({ name }) => /hero|display|headline|title|h1\b/i.test(name));
  const display = typographyValue(displayToken?.value ?? '');
  const canvas = cssValue(tokens.canvas, '#ffffff');
  const ink = cssValue(tokens.ink, '#171717');
  const radius = cssValue(tokens.radius, '0px');
  const properties = {
    'base-canvas': cssValue(tokens.baseCanvas, canvas),
    'canvas': canvas,
    'surface': cssValue(tokens.surface, canvas),
    'ink': ink,
    'muted-ink': `color-mix(in srgb, ${cssValue(tokens.muted, ink)} 35%, var(--ink))`,
    'surface-ink': cssValue(tokens.surfaceInk, ink),
    'surface-muted': `color-mix(in srgb, ${cssValue(tokens.surfaceMuted ?? tokens.muted, ink)} 35%, var(--surface-ink))`,
    'primary': cssValue(tokens.primary, '#454545'),
    'accent': cssValue(tokens.accent, 'currentColor'),
    'on-primary': cssValue(tokens.onPrimary, '#ffffff'),
    'surface-on-primary': cssValue(tokens.surfaceOnPrimary ?? tokens.onPrimary, '#ffffff'),
    'surface-on-secondary': cssValue(tokens.surfaceOnSecondary ?? tokens.ink, ink),
    'edge': `${cssValue(tokens.borderWidth, '1px')} ${cssValue(tokens.borderStyle, 'solid')} ${cssValue(tokens.border, '#b8b8b8')}`,
    'radius': radius,
    'button-radius': cssValue(tokens.buttonRadius, radius),
    'input-radius': cssValue(tokens.inputRadius, radius),
    'shadow': cssValue(tokens.shadow, 'none'),
    'font-display': `${headingFont}, system-ui, "Microsoft YaHei", sans-serif`,
    'font-body': `${bodyFont}, system-ui, "Microsoft YaHei", sans-serif`,
    'display-weight': display.weight || '700',
    'headline-case': tokens.uppercase ? 'uppercase' : 'none',
    'tracking': cssValue(tokens.tracking, display.tracking || 'normal'),
  };
  const customCss = Object.entries(properties).map(([name, value]) => `  --${name}: ${value};`).join('\n');
  const sections = renderContent(tokens, { heading: headingFont, body: bodyFont });
  const sectionsHtml = blueprint.map(({ id, title }, index) => `
  <section id="${id}" aria-labelledby="${id}-heading">
    <p class="section-eyebrow">${String(index + 1).padStart(2, '0')}</p>
    <h2 class="section-heading" id="${id}-heading">${escapeHtml(headingLabels[id] ?? title)}</h2>
    ${sections[id]}
  </section>`).join('\n');
  const name = escapeHtml(meta.name);
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} 设计系统解析</title>
<style>
${fontFace}
:root {
${customCss}
}
${commonCss}
</style>
</head>
<body id="top">
<header class="nav">
  <div class="nav-inner">
    <a class="nav-brand" href="#top"><img src="${escapeHtml(icon)}" alt="" width="24" height="24">${name}</a>
  </div>
</header>
<main>
  <header class="hero"${cover ? ' data-cover' : ''}>
    <div class="hero-content">
      <h1 style="${sampleVariables(display.sizes, '56px')}">${name} 设计系统解析</h1>
      <p>${escapeHtml(meta.summary)}</p>
      <div class="hero-actions"><a class="btn btn-primary" href="#palette">查看色彩</a><a class="btn btn-secondary" href="#product">查看产品示例</a></div>
    </div>
    ${cover ? `<img class="hero-cover" src="${escapeHtml(cover)}" alt="${name} 风格封面">` : ''}
  </header>
${sectionsHtml}
</main>
<footer class="footer">
  <span>来源与署名 ${escapeHtml(meta.attribution)}</span>
  <a href="${escapeHtml(meta.sourceUrl)}" target="_blank" rel="noopener noreferrer">查看原始设计页</a>
  <a href="./LICENSE.txt" target="_blank" rel="noopener noreferrer">许可证</a>
  ${usesInter ? `<a href="${stripeAssets}/Inter-LICENSE.txt" target="_blank" rel="noopener noreferrer">Inter 字体许可</a>` : ''}
  <a href="#top">回到顶部</a>
</footer>
</body>
</html>
`;
}
