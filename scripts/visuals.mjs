import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { withBrowser, waitFor } from './browser.mjs';

function extractVisual() {
  const style = (selector) => getComputedStyle(document.querySelector(selector) || document.body);
  const body = style('body');
  const heading = style('h1, h2');
  const button = style(
    '#buttons button:not(:disabled), #buttons a, #guide-buttons a, #guide-buttons button:not(:disabled)',
  );
  const card = style(
    '#cards article, #cards .card, #guide-cards article, #cards [class*="card"]:not([class*="grid"]), #stays article, #experience article, #ways article, .swatch:has(.chip), .swatch:has(.swatch-chip)',
  );
  const hex = (value) => {
    if (!value || value === 'rgba(0, 0, 0, 0)') return '';
    return (
      '#' +
      value
        .match(/\d+/g)
        .slice(0, 3)
        .map((n) => Number(n).toString(16).padStart(2, '0'))
        .join('')
    );
  };
  const palette = document.querySelector('#palette, #tokens, #colors') || document.querySelector('section');
  const chips = Array.from(
    palette?.querySelectorAll('.swatch .chip, .swatch-chip, [style*="background"]') || [],
    (el) => hex(getComputedStyle(el).backgroundColor),
  );
  const codes = palette?.innerText.match(/#[a-f\d]{6}\b/gi) || [];
  const background = hex(body.backgroundColor) || hex(style('html').backgroundColor) || '#ffffff';
  const foreground = hex(body.color);
  const surface = hex(card.backgroundColor) || background;
  let accent = hex(button.backgroundColor) || chips.find(Boolean) || codes[0] || foreground;
  const colors = [
    ...new Set(
      [
        accent,
        ...chips,
        ...codes,
        foreground,
        background,
        surface,
        hex(button.color),
        hex(card.borderTopColor),
        hex(heading.color),
      ]
        .filter(Boolean)
        .map((x) => x.toLowerCase()),
    ),
  ];
  // Some demos use transparent buttons or a background image. Preserve the
  // original swatches, but pick a legible control color for the shared samples.
  function luminance(color) {
    const [r, g, b] = color
      .slice(1)
      .match(/../g)
      .map((pair) => {
        const v = parseInt(pair, 16) / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const contrast = (a, b) =>
    (Math.max(luminance(a), luminance(b)) + 0.05) / (Math.min(luminance(a), luminance(b)) + 0.05);
  accent = colors.find((c) => contrast(c, background) >= 2 && contrast(c, surface) >= 2) || foreground;
  return {
    colors,
    background,
    foreground,
    accent,
    surface,
    radius: card.borderTopLeftRadius,
    buttonRadius: button.borderTopLeftRadius,
    font: heading.fontFamily,
    weight: heading.fontWeight,
    shadow: card.boxShadow,
    border: card.borderTop,
  };
}

// Only generated cache entries are written. Keep imported showcase files byte-identical.
export async function buildVisuals(data, root) {
  const folder = path.join(root, 'data', 'thumbs');
  fs.mkdirSync(folder, { recursive: true });
  const cacheFile = path.join(root, '.tmp', 'visuals.json');
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};
  const version = fs.readFileSync(fileURLToPath(import.meta.url));
  const manifest = fs.readFileSync(path.join(root, 'assets', 'manifest.json'));
  const base = createHash('sha256').update(version).update(manifest);
  const visuals = {};
  const jobs = [];
  const digest = (file) =>
    createHash('sha256')
      .update(fs.readFileSync(path.join(root, file)))
      .digest('hex');
  for (const item of [...data.brands, ...data.styles]) {
    for (const src of [item.previewLight, item.previewDark].filter(Boolean)) {
      const file = path.join(root, src);
      const hash = base.copy().update(fs.readFileSync(file)).digest('hex');
      const thumb =
        src === item.previewLight ? 'data/thumbs/' + item.docPath.split('/')[1] + '-' + item.id + '.webp' : '';
      if (
        cache[src]?.hash === hash &&
        (!thumb || (fs.existsSync(path.join(root, thumb)) && digest(thumb) === cache[src].digest))
      ) {
        visuals[src] = cache[src].visual;
      } else jobs.push({ src, file, hash, thumb });
    }
  }
  if (jobs.length)
    await withBrowser(async (client) => {
      await client.send('Emulation.setDeviceMetricsOverride', {
        width: 1120,
        height: 720,
        deviceScaleFactor: 0.55,
        mobile: false,
      });
      await client.send('Emulation.setScrollbarsHidden', { hidden: true });
      await client.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
      });
      for (const { src, file, hash, thumb } of jobs) {
        const url = pathToFileURL(file).href;
        await client.send('Page.navigate', { url });
        await waitFor(
          () =>
            client
              .eval('location.href === ' + JSON.stringify(url) + ' && document.readyState === "complete"')
              .catch(() => false),
          15000,
          20,
        );
        const visual = await client.eval('document.fonts.ready.then(() => (' + extractVisual.toString() + ')())');
        if (thumb) {
          const shot = await client.send('Page.captureScreenshot', { format: 'webp', quality: 81 });
          fs.writeFileSync(path.join(root, thumb), Buffer.from(shot.data, 'base64'));
          visual.thumb = thumb;
        }
        visuals[src] = visual;
        cache[src] = { hash, visual, digest: thumb ? digest(thumb) : undefined };
      }
      fs.writeFileSync(cacheFile, JSON.stringify(cache));
    });
  const attach = `for (const it of [...window.__WORKBENCH_DATA__.brands,...window.__WORKBENCH_DATA__.styles]) {
    it.visual = visuals[it.previewLight];
    it.darkVisual = visuals[it.previewDark];
  }`;
  fs.writeFileSync(
    path.join(root, 'data', 'visuals.js'),
    '(() => { const visuals = ' + JSON.stringify(visuals) + ';' + attach + '})();',
  );
  console.log('Preview visuals:', Object.keys(visuals).length, 'variants,', jobs.length, 'rendered');
}
