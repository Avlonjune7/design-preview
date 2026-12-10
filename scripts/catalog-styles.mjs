const layoutMarks = {
  'asymmetric-grid': '1,1,13,22 16,1,7,7 16,10,7,13',
  'bento-grid': '1,1,13,13 16,1,7,13 1,16,7,7 10,16,13,7',
  'card-stack': '5,1,14,16 3,4,14,16 1,7,14,16',
  'dashboard-layout': '1,1,5,22 8,1,15,5 8,8,7,7 17,8,6,7 8,17,15,6',
  'f-pattern-layout': '1,1,22,4 1,8,16,4 1,15,9,3 1,21,9,2',
  'full-page-scroll': '1,1,22,14 1,17,22,6',
  'hero-fullscreen': '1,1,22,22 5,10,13,3 5,15,7,2',
  'holy-grail-layout': '1,1,22,4 1,7,4,12 7,7,10,12 19,7,4,12 1,21,22,2',
  'horizontal-gallery': '1,3,8,17 11,3,8,17 21,3,3,17',
  'magazine-grid': '1,1,22,4 1,7,12,10 15,7,8,5 15,14,8,3 1,19,22,4',
  'masonry-flow': '1,1,6,13 1,16,6,7 9,1,6,8 9,11,6,12 17,1,6,16 17,19,6,4',
  'parallax-editorial': '1,1,15,15 5,5,14,13 9,9,14,14',
  'parallax-sections': '1,1,22,9 1,12,22,11 8,4,13,3 3,16,13,3',
  'scrollytelling': '1,1,22,12 1,16,3,3 6,16,17,3 1,21,3,2 6,21,14,2',
  'sidebar-fixed': '1,1,6,22 9,1,14,5 9,8,14,6 9,16,14,7',
  'split-screen': '1,1,10,22 13,1,10,22',
  'timeline-vertical': '11,1,2,22 1,3,8,4 15,10,8,4 1,17,8,4',
  'z-pattern-layout': '1,1,9,4 14,1,9,4 10,8,4,3 7,13,4,3 1,19,9,4 14,19,9,4',
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function blendColor(color, background = [0, 0, 0]) {
  let rgb;
  let opacity;
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const digits = hex.length <= 4 ? [...hex].map((digit) => digit.repeat(2)).join('') : hex;
    const [red, green, blue, alpha = 1] = digits.match(/../g).map((pair) => parseInt(pair, 16) / 255);
    rgb = [red, green, blue];
    opacity = alpha;
  } else {
    const [red, green, blue, alpha = '1'] = color.slice(color.indexOf('(') + 1, -1).split(/\s*,\s*/);
    rgb = [red, green, blue].map((channel) => parseFloat(channel) / (channel.endsWith('%') ? 100 : 255));
    opacity = parseFloat(alpha) / (alpha.endsWith('%') ? 100 : 1);
  }
  return rgb.map((channel, index) => channel * opacity + background[index] * (1 - opacity));
}

function luminance(color) {
  return color.map((channel) => (
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  )).reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
}

function readable(candidates, background) {
  const backdrop = luminance(background);
  const hasContrast = (color) => {
    const foreground = luminance(blendColor(color, background));
    return (Math.max(backdrop, foreground) + 0.05) / (Math.min(backdrop, foreground) + 0.05) >= 4.5;
  };
  return candidates.find(hasContrast) ?? (backdrop > 0.18 ? '#000000' : '#ffffff');
}

function layoutShapes(slug, fill, accent) {
  return layoutMarks[slug].split(' ').map((geometry, index) => {
    const [x, y, width, height] = geometry.split(',');
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx=".75" fill="${index % 2 ? accent : fill}"/>`;
  }).join('');
}

export function styleIcon(style) {
  const { css, palette, slug, styleType, category } = style;
  const background = /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(css.bgPrimary) ? css.bgPrimary : '#18213d';
  const main = readable([palette.primary], blendColor(background));
  const accent = css.accent.toLowerCase() === background.toLowerCase() ? main : css.accent;
  let shape;

  if (styleType === 'layout') {
    shape = layoutShapes(slug, main, accent);
  } else if (css.blur) {
    shape = `<circle cx="8" cy="8" r="5" fill="${accent}"/><rect x="7" y="7" width="13" height="13" rx="3" fill="${main}" fill-opacity=".5" stroke="${main}"/>`;
  } else if (css.headingFont.includes('monospace')) {
    shape = `<path d="m5 7 5 5-5 5m7 0h7" fill="none" stroke="${main}" stroke-width="2.4"/>`;
  } else if (category === 'retro') {
    shape = `<path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" stroke="${accent}" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="${main}"/>`;
  } else if (css.borderWidth === '4px' || /brutal|grunge|dada/.test(slug)) {
    shape = `<path d="M7 7h13v13H7z" fill="${accent}"/><path d="M4 4h13v13H4z" fill="${main}"/>`;
  } else if (category === 'minimal') {
    shape = `<path d="M4 6h16M4 18h16" stroke="${main}" stroke-width="1"/><path d="M8 9h8v6H8z" fill="${accent}"/>`;
  } else if (category === 'expressive') {
    shape = `<path d="m12 3 9 16H3z" fill="${main}"/><circle cx="16" cy="13" r="4" fill="${accent}"/>`;
  } else {
    shape = `<rect x="4" y="4" width="10" height="10" rx="2" fill="${main}"/><circle cx="15" cy="15" r="5" fill="${accent}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><title>${escapeHtml(style.name)}</title><path d="M0 0h24v24H0z" fill="${background}"/>${shape}</svg>\n`;
}

function tokenRows(object, prefix = '') {
  return Object.entries(object).flatMap(([key, value]) => {
    const name = `${prefix}${key}`;
    return typeof value === 'string' ? [{ name, value }] : tokenRows(value, `${name}.`);
  });
}

export function styleSpec(style, markdown) {
  const { css, palette, slug, styleType } = style;
  const tokenBlock = /^##[^\n]*Design Tokens[^\n]*\n\s*```json\s*\n([\s\S]*?)\n\s*```/im.exec(markdown);
  if (!tokenBlock) throw new Error(`${slug} 缺少 Design Tokens JSON 区块`);
  const designTokens = JSON.parse(tokenBlock[1]);
  const baseCanvas = /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(css.bgPrimary) ? css.bgPrimary : '#060A13';
  const canvas = blendColor(css.bgPrimary, blendColor(baseCanvas));
  const surface = blendColor(css.bgSecondary, canvas);
  const localColors = [palette.primary, palette.secondary, ...palette.accent];
  const buttonInks = [css.btnFg, css.textPrimary, css.textMuted, ...localColors];
  const ink = readable([css.textPrimary, css.textMuted, ...localColors], canvas);
  const surfaceInk = readable([css.textPrimary, css.textMuted, ...localColors], surface);
  const muted = readable([css.textMuted, ...localColors, ink], canvas);
  const surfaceMuted = readable([css.textMuted, ...localColors, surfaceInk], surface);
  const layoutMark = styleType === 'layout'
    ? `<svg viewBox="0 0 24 24" role="img" aria-label="${escapeHtml(style.name)}布局示意">${layoutShapes(slug, surfaceInk, css.accent)}</svg>`
    : '';

  return {
    primary: css.btnBg,
    canvas: css.bgPrimary,
    baseCanvas,
    surface: css.bgSecondary,
    ink,
    muted,
    surfaceInk,
    surfaceMuted,
    border: css.borderColor,
    onPrimary: readable(buttonInks, blendColor(css.btnBg, canvas)),
    surfaceOnPrimary: readable(buttonInks, blendColor(css.btnBg, surface)),
    surfaceOnSecondary: readable([css.textPrimary, css.textMuted, ...localColors], blendColor(css.bgPrimary, surface)),
    headingFont: css.headingFont,
    bodyFont: css.bodyFont,
    radius: css.radius,
    shadow: css.shadow,
    accent: css.accent,
    borderWidth: css.borderWidth,
    borderStyle: css.borderStyle,
    tracking: css.tracking,
    uppercase: css.uppercase,
    blur: css.blur,
    layoutMark,
    palette: [
      { name: 'primary', value: palette.primary },
      { name: 'secondary', value: palette.secondary },
      ...palette.accent.map((value, index) => ({ name: `accent.${index + 1}`, value })),
    ],
    spacing: tokenRows(designTokens.spacing),
    radii: [{ name: 'radius', value: css.radius }, { name: 'border.radius', value: designTokens.border.radius }],
    typeScale: tokenRows(designTokens.typography.sizes),
  };
}
