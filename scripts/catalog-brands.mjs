const profiles = [
  ['binance coinbase kraken mastercard mercury nerdwallet revolut wise', '金融服务', '从概览到确认', '把关键数据、费用和主要操作放在同一阅读路径上。', '账户概览', '交易记录', '操作说明'],
  ['bmw bmw-m bugatti dji ferrari hp lamborghini meta nike renault spacex tesla', '产品展示', '先了解产品，再比较规格', '让产品主题占据视觉中心，逐步展开规格和选购信息。', '产品概览', '规格对比', '订购须知'],
  ['aljazeera theverge wired', '新闻媒体', '先读头条，再看专题', '用标题字号、栏目标签和分隔线组织连续更新的内容。', '最新报道', '深度专题', '编辑精选'],
  ['dell-1996 mydealz oracle pinterest sap uber vodafone', '消费与企业服务', '快速定位服务入口', '用清晰的导航、可比较的内容分组和明确的下一步组织页面。', '服务分类', '热门内容', '支持入口'],
  ['1win nintendo-2001 playstation spotify', '数字娱乐', '从发现内容到进入详情', '在同一阅读节奏中展示内容分类、重点推荐和次要操作。', '内容推荐', '分类浏览', '使用说明'],
  ['airtable cal clay framer intercom jobright lovable miro slack superhuman webflow zapier', '协作与效率', '把下一步工作放在手边', '通过内容面板、操作层级和可扫读的条目呈现任务与结果。', '工作概览', '最近更新', '操作指南'],
  ['clickhouse composio cursor expo hashicorp ibm mintlify mongodb nvidia opencode.ai opencode-ai replicate resend sanity sentry voltagent warp', '开发平台', '让项目状态一目了然', '将主要操作、状态和技术文档按使用顺序组合。', '项目状态', '配置入口', '参考文档'],
  ['cohere elevenlabs minimax mistral.ai mistral-ai ollama runwayml together.ai together-ai x.ai x-ai', '人工智能', '从能力概览到使用示例', '通过清晰的内容章节说明产品能力、使用方式和主要操作。', '能力概览', '使用示例', '开发文档'],
  ['oura starbucks', '健康与生活', '把日常体验放在页面中心', '用清晰的内容编排呈现日常体验、产品信息和使用入口。', '产品特色', '使用体验', '详细说明'],
];

// These source documents describe their tokens in prose and tables.
const proseTokens = {
  kraken: { bg: '#ffffff', card: '#ffffff', fg: '#101114', btnBg: '#7132f5', btnFg: '#ffffff', title: 'Kraken-Brand', body: 'Kraken-Product', size: '48px', weight: '700' },
  lamborghini: { bg: '#000000', card: '#202020', fg: '#ffffff', btnBg: '#ffc000', btnFg: '#000000', title: 'LamboType', body: 'LamboType', size: '120px', weight: '400' },
  lovable: { bg: '#f7f4ed', card: '#fcfbf8', fg: '#1c1c1c', btnBg: '#1c1c1c', btnFg: '#fcfbf8', title: 'Camera Plain Variable', body: 'Camera Plain Variable', size: '60px', weight: '600' },
  mastercard: { bg: '#f3f0ee', card: '#fcfbfa', fg: '#141413', btnBg: '#141413', btnFg: '#f3f0ee', mark: '#eb001b', title: 'MarkForMC', body: 'MarkForMC', size: '64px', weight: '500' },
  runwayml: { bg: '#000000', card: '#1a1a1a', fg: '#ffffff', btnBg: '#767d88', btnFg: '#ffffff', title: 'abcNormal', body: 'abcNormal', size: '48px', weight: '400' },
  sanity: { bg: '#0b0b0b', card: '#212121', fg: '#ffffff', btnBg: '#f36458', btnFg: '#0b0b0b', title: 'waldenburgNormal', body: 'waldenburgNormal', size: '112px', weight: '400', radius: '6px', buttonRadius: '99999px' },
  spotify: { bg: '#121212', card: '#181818', fg: '#ffffff', btnBg: '#1ed760', btnFg: '#000000', title: 'SpotifyMixUITitle', body: 'SpotifyMixUI', size: '24px', weight: '700', radius: '8px', buttonRadius: '9999px', shadow: '0 8px 24px rgba(0,0,0,0.5)' },
  starbucks: { bg: '#f2f0eb', card: '#ffffff', fg: '#006241', btnBg: '#00754a', btnFg: '#ffffff', mark: '#006241', title: 'SoDoSans', body: 'SoDoSans', size: '24px', weight: '600', radius: '12px', buttonRadius: '50px', shadow: '0 0 0.5px rgba(0,0,0,0.14), 0 1px 1px rgba(0,0,0,0.24)' },
  tesla: { bg: '#ffffff', card: '#f4f4f4', fg: '#171a20', btnBg: '#3e6ae1', btnFg: '#ffffff', title: 'Universal Sans Display', body: 'Universal Sans Text', size: '40px', weight: '500' },
  theverge: { bg: '#131313', card: '#2d2d2d', fg: '#ffffff', btnBg: '#3cffd0', btnFg: '#131313', title: 'Manuka', body: 'PolySans', size: '60px', weight: '900' },
};

const defaultColorRoles = {
  revolut: ['canvas-dark', 'surface-deep', 'on-dark', 'on-dark-mute'],
};

// Each variant has a documented site or full-page context and a complete token palette.
const pageThemes = {
  aljazeera: {
    light: { label: '浅色新闻站', canvas: 'canvas', surface: 'soft', ink: 'ink', muted: 'slate', border: 'hairline', primary: 'ink', onPrimary: 'on-primary', accent: 'primary' },
    dark: { label: '深色集团站', canvas: 'network-canvas', surface: 'indigo', ink: 'on-primary', muted: 'mist', border: 'gold', primary: 'ink', onPrimary: 'on-primary', accent: 'amber' },
  },
  binance: {
    light: { label: '浅色交易场景', canvas: 'canvas-light', surface: 'surface-soft-light', ink: 'body-on-light', muted: 'muted', border: 'hairline-on-light' },
    dark: { label: '深色营销场景', canvas: 'canvas-dark', surface: 'surface-card-dark', ink: 'body', muted: 'muted-strong', border: 'hairline-on-dark' },
  },
  mercury: {
    light: { label: '浅色产品与定价', canvas: 'canvas', surface: 'lavender', ink: 'ink', muted: 'ink-secondary', border: 'fog' },
    dark: { label: '深色首页', canvas: 'night', surface: 'night-raised', ink: 'on-dark', muted: 'fog', border: 'slate' },
  },
  playstation: {
    light: { label: '浅色游戏目录与支持', canvas: 'canvas-light', surface: 'surface-card', ink: 'ink', muted: 'mute-light', border: 'hairline-light' },
    dark: { label: '深色游戏专题', canvas: 'canvas-dark', surface: 'surface-dark-card', ink: 'on-dark', muted: 'mute-dark', border: 'hairline-dark' },
  },
  sentry: {
    light: { label: '浅色定价与联系', canvas: 'surface-canvas-light', surface: 'surface-press-light', ink: 'ink-deep', muted: 'accent-violet-mid', border: 'hairline-cloud', primary: 'primary', onPrimary: 'on-primary', accent: 'accent-lime' },
    dark: { label: '深色营销与功能介绍', canvas: 'surface-canvas-dark', surface: 'surface-night', ink: 'on-primary', muted: 'on-dark-muted', border: 'hairline-violet', primary: 'on-primary', onPrimary: 'ink-deep', accent: 'accent-lime' },
  },
  spacex: {
    light: { label: '浅色商城', canvas: 'canvas-light', surface: 'canvas-cool', ink: 'ink', muted: 'ink-mute', border: 'hairline-on-light', primary: 'canvas-cool', onPrimary: 'ink' },
    dark: { label: '深色营销场景', canvas: 'canvas-night', surface: 'canvas-night-soft', ink: 'link-on-dark', muted: 'on-primary-mute', border: 'hairline-on-dark', primary: 'primary', onPrimary: 'on-primary' },
  },
};

const sourceFeatures = [
  [/casino|game-tile|sportsbook/i, '游戏卡片与赛事入口', '游戏卡片集中呈现，底色通过明度区分层级'],
  [/sticker|mascot|claymation/i, '插画', '以插画和内容色块呈现重点'],
  [/collage|photo-first|photography|cinematic/i, '大幅图像', '图像在版面中承担主要视觉权重'],
  [/gradient|ambient glow/i, '渐变', '在主要内容区使用渐变作为视觉强调'],
  [/pill-shap|pill button|pill cta|full-pill/i, '胶囊按钮', '主要控件采用胶囊造型'],
  [/uppercase|all.caps/i, '大写标题', '拉丁标题使用大写排版'],
  [/monospace|terminal|command center/i, '等宽排版', '以等宽字体呈现代码或技术标记'],
  [/editorial|broadsheet|newsprint/i, '编辑式排版', '通过标题与正文的层级建立编辑式阅读节奏'],
  [/hairline|micro.border/i, '细分隔线', '以细线区分相邻的内容区域'],
  [/generous whitespace|ample whitespace|white space/i, '留白', '用留白分隔章节并突出主内容'],
];

const readGroups = markdown => {
  const front = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/u.exec(markdown)?.[1] ?? '';
  const groups = {};
  let group;
  let token;
  for (const line of front.split(/\r?\n/)) {
    const match = /^( *)([a-zA-Z][\w-]*):\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, indent, key, raw] = match;
    const value = raw.trim().replace(/^(['"])(.*)\1$/, '$2');
    if (indent.length === 0) {
      group = groups[key] = {};
    } else if (group && indent.length === 2) {
      token = key;
      group[token] = value || {};
    } else if (group && indent.length === 4 && typeof group[token] === 'object') {
      group[token][key] = value;
    }
  }
  return groups;
};

const isColor = value => typeof value === 'string'
  && /^(?:#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})|rgba?\([\d.\s,%]+\))$/i.test(value);
const isLength = value => typeof value === 'string' && /^(?:0|-?[\d.]+(?:px|rem|em|%))$/.test(value);
const safeFont = (value, fallback) => typeof value === 'string' && /^[\w .,'"-]+$/.test(value)
  ? value : fallback;
function tokenRef(value, group) {
  const match = typeof value === 'string' && value.match(/^\{([\w-]+)\.([\w-]+)\}$/);
  return match && match[1] === group ? match[2] : undefined;
}
const tokenRows = (items, shouldInclude, limit = 16) => Object.entries(items)
  .filter(([, value]) => shouldInclude(value))
  .slice(0, limit)
  .map(([name, value]) => ({ name, value }));

function colorChannels(value, background = [255, 255, 255]) {
  if (value.startsWith('#')) {
    const hex = value.slice(1);
    const expanded = hex.length <= 4 ? [...hex].map(digit => digit + digit).join('') : hex;
    const [red, green, blue, alpha = 255] = expanded.match(/../g).map(channel => parseInt(channel, 16));
    return [red, green, blue].map((channel, index) => (channel * alpha + background[index] * (255 - alpha)) / 255);
  }
  const [red, green, blue, alpha = 1] = value.match(/[\d.]+%?/g).map(channel =>
    channel.endsWith('%') ? parseFloat(channel) * 2.55 : Number(channel));
  return [red, green, blue].map((channel, index) => channel * alpha + background[index] * (1 - alpha));
}

function luminance(channels) {
  const [red, green, blue] = channels.map(channel => {
    const sRGB = channel / 255;
    return sRGB <= 0.04045 ? sRGB / 12.92 : ((sRGB + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function readableColor(candidates, ...surfaces) {
  const backgrounds = surfaces.map(surface => colorChannels(surface));
  return [...candidates, '#000000', '#ffffff'].find(value => isColor(value) && backgrounds.every(background => {
    const a = luminance(colorChannels(value, background));
    const b = luminance(background);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5;
  })) ?? candidates[0];
}

function componentRadius(component, rounded) {
  const value = component?.rounded ?? component?.borderRadius ?? component?.radius;
  return rounded[tokenRef(value, 'rounded')] ?? value;
}

export function brandSpec(brand, markdown) {
  const { colors = {}, typography = {}, rounded = {}, spacing = {}, components = {} } = readGroups(markdown);
  const sourceCss = brand.css;
  const profile = profiles.find(([ids]) => ids.split(' ').includes(brand.dir)) ?? profiles[5];
  const [, group, headline, purpose, ...rows] = profile;
  const legacy = proseTokens[brand.dir] ?? {};
  const componentKeys = Object.keys(components);
  const primaryKey = componentKeys.find(key => /^button-primary(?:-pill)?$/.test(key))
    ?? componentKeys.find(key => /^button-primary-(?:dark|filled)$/.test(key));
  const cardKey = componentKeys.find(key => /^(?:card-base|card-content|feature-card|product-card)$/.test(key));
  const headingKey = Object.keys(typography).find(key => /display|hero|^h1$/.test(key)) ?? Object.keys(typography)[0];
  const bodyKey = Object.keys(typography).find(key => /^(?:body|body-md|text-body)$/.test(key))
    ?? Object.keys(typography).find(key => /^body-/.test(key));

  const fromColor = (keys, fallback) => keys.map(key => colors[key]).find(isColor) ?? fallback;
  const heading = typography[headingKey] ?? {};
  const body = typography[bodyKey] ?? {};
  const [canvasRole, surfaceRole, inkRole, mutedRole] = defaultColorRoles[brand.dir] ?? [];
  const primaryComponent = components[primaryKey];
  const buttonBackground = colors[tokenRef(primaryComponent?.backgroundColor, 'colors')] ?? primaryComponent?.backgroundColor;
  const buttonInk = colors[tokenRef(primaryComponent?.textColor, 'colors')] ?? primaryComponent?.textColor;
  const primary = legacy.btnBg ?? (isColor(buttonBackground) ? buttonBackground : fromColor(['primary'], sourceCss.btnBg));
  const canvas = legacy.bg ?? fromColor([canvasRole, 'canvas', 'canvas-light', 'canvas-night', 'surface-canvas-light'], sourceCss.bg);
  const surface = legacy.card ?? fromColor([surfaceRole, 'surface-card', 'surface-soft', 'surface-1', 'panel', 'surface', 'canvas-soft', 'paper', 'soft', 'surface-elev'], sourceCss.card);
  const ink = legacy.fg ?? fromColor([inkRole, 'ink', 'body', 'on-dark'], sourceCss.fg);
  const muted = fromColor([mutedRole, 'muted', 'mute', 'ink-muted', 'body', 'ink-soft'], sourceCss.muted);
  const border = fromColor(['hairline', 'hairline-soft', 'border', 'border-light'], sourceCss.border);
  const onPrimary = legacy.btnFg ?? (isColor(buttonBackground) && isColor(buttonInk)
    ? buttonInk : fromColor(['on-primary', 'primary-on'], sourceCss.btnFg));
  const radius = [legacy.radius, componentRadius(components[cardKey], rounded), rounded.md, rounded.sm, rounded.none, sourceCss.radius].find(isLength);
  const buttonRadius = [legacy.buttonRadius, componentRadius(components[primaryKey], rounded), sourceCss.radius].find(isLength);
  const inputRadius = componentRadius(components['text-input'], rounded);
  const headingFont = safeFont(legacy.title ?? heading.fontFamily, sourceCss.headingFont);
  const bodyFont = safeFont(legacy.body ?? body.fontFamily, sourceCss.bodyFont);
  const accent = fromColor(['accent', 'brand-green', 'brand-yellow', 'accent-blue'], sourceCss.accent);
  const shadow = legacy.shadow ?? components[cardKey]?.shadow;
  const typeScale = Object.entries(typography).filter(([, value]) => isLength(value.fontSize))
    .slice(0, 12).map(([name, value]) => ({
      name,
      value: [value.fontSize, value.fontWeight, value.lineHeight, value.letterSpacing].filter(Boolean).join(' / '),
    }));
  if (legacy.size) {
    typeScale.push({ name: 'Display', value: `${legacy.size} / ${legacy.weight}` });
  }
  const activeColors = new Set([primary, canvas, surface, ink, muted, border, onPrimary, accent]);
  const prioritizedColors = Object.entries(colors).sort(([, a], [, b]) =>
    Number(activeColors.has(b)) - Number(activeColors.has(a)));
  const palette = tokenRows(Object.fromEntries(prioritizedColors), isColor);
  if (!palette.length) {
    const prosePalette = markdown.split(/^## 3\./m)[0];
    for (const [, name, value] of prosePalette.matchAll(/^- \*\*([^*]+)\*\* \(`(#[\da-f]{3,8})`\)/gmi)) {
      palette.push({ name, value });
      if (palette.length >= 16) break;
    }
    if (!palette.length) brand.palette.forEach((value, index) => palette.push({ name: `色样 ${index + 1}`, value }));
  }

  const takeaways = /[\u3400-\u9fff]/u.test(brand.when) ? brand.borrowItems : [];
  const descriptionHeader = markdown.split(/^colors:/m)[0].slice(0, 1600);
  const features = sourceFeatures.filter(([pattern]) => pattern.test(descriptionHeader)).slice(0, 3);
  const standard = {
    primary, canvas, surface, ink, muted, border, onPrimary, headingFont, bodyFont, radius, accent,
    buttonRadius, inputRadius: isLength(inputRadius) ? inputRadius : radius,
    shadow: typeof shadow === 'string' && /^[\w\s#.,%()+-]+$/.test(shadow) ? shadow : 'none',
    spacing: tokenRows(spacing, isLength), radii: tokenRows(rounded, isLength), palette, typeScale,
    tracking: isLength(heading.letterSpacing) ? heading.letterSpacing : 'normal',
    label: '默认预览',
  };
  const variants = pageThemes[brand.dir];
  const buildVariant = ({ label, ...roles }) => ({
    ...standard,
    ...Object.fromEntries(Object.entries(roles).map(([field, key]) => [field, fromColor([key], standard[field])])),
    label,
  });
  const fixContrast = theme => {
    const readableInk = readableColor([theme.ink, colors['on-dark'], colors['on-primary'], sourceCss.fg], theme.canvas, theme.surface);
    return {
      ...theme,
      ink: readableInk,
      muted: readableColor([theme.muted, colors.body, colors.slate, readableInk], theme.canvas, theme.surface),
      onPrimary: readableColor([theme.onPrimary, colors.ink, colors['on-dark']], theme.primary),
    };
  };
  return {
    group,
    headline,
    markColor: fromColor(['primary'], legacy.mark ?? legacy.btnBg ?? sourceCss.accent),
    summary: takeaways.length ? `适用场景包括${brand.when}。`
      : `${features.map(([, , description]) => `${description}。`).join('') || purpose}${variants
        ? `分别展示${variants.light.label}与${variants.dark.label}。`
        : `以 ${canvas} 为画布，主色为 ${primary}。`}标题字体为 ${headingFont.split(',')[0].replace(/^['"]|['"]$/g, '')}。`,
    keywords: [group, ...rows, ...features.map(([, keyword]) => keyword), ...takeaways],
    light: fixContrast(variants ? buildVariant(variants.light) : standard),
    dark: variants ? fixContrast(buildVariant(variants.dark)) : null,
  };
}
