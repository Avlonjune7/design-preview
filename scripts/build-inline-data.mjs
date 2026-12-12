import { buildVisuals } from './visuals.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const OPTIONAL_LAYOUT_IDS = new Set([
  'bento-grid',
  'masonry-flow',
  'split-screen',
  'full-page-scroll',
  'timeline-vertical',
  'card-stack',
  'sidebar-fixed',
  'magazine-grid',
  'hero-fullscreen',
  'f-pattern-layout',
  'z-pattern-layout',
  'holy-grail-layout',
  'dashboard-layout',
  'asymmetric-grid',
  'parallax-sections',
]);

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return {};
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function loadSourcePathMap() {
  const manifest = readJsonIfExists(path.join(rootDir, 'assets', 'manifest.json'));
  const map = new Map();
  if (Array.isArray(manifest.files)) {
    for (const file of manifest.files) {
      if (file.localPath && file.sourcePath) {
        map.set(file.localPath, file.sourcePath);
      }
    }
  }
  return map;
}

const sourcePathMap = loadSourcePathMap();

function extractSections(previewRelPath) {
  if (!previewRelPath) return [];
  const fullPath = path.join(rootDir, previewRelPath);
  if (!fs.existsSync(fullPath)) return [];
  const html = fs.readFileSync(fullPath, 'utf8');
  const sections = [];
  for (const match of html.matchAll(/<section\b[^>]*\bid=["']([^"']+)["'][^>]*>([\s\S]*?)<\/section>/gi)) {
    const id = match[1].trim();
    const h2Match = match[2].match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const rawTitle = h2Match
      ? h2Match[1]
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/\s+/g, ' ')
          .trim()
      : '';
    sections.push({ id, title: rawTitle || id });
  }
  return sections;
}

function sortItems(items) {
  return items.sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    return a.name.localeCompare(b.name, 'zh-CN');
  });
}

function scanBrands() {
  const brandsDir = path.join(rootDir, 'content', 'brands');
  if (!fs.existsSync(brandsDir)) return [];

  const items = [];
  for (const entry of fs.readdirSync(brandsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const id = entry.name;
    const docRel = `content/brands/${id}/DESIGN.md`;
    const docPath = path.join(rootDir, docRel);
    if (!fs.existsSync(docPath)) continue;

    const meta = readJsonIfExists(path.join(brandsDir, id, 'meta.json'));
    const previewLight = meta.previewLight || '';
    const mappedSource = sourcePathMap.get(docRel) || '';
    const skillDocPath = mappedSource.startsWith('skills/me-ui/')
      ? mappedSource.slice('skills/me-ui/'.length)
      : `brands/${id}/DESIGN.md`;
    items.push({
      id: meta.id || id,
      name: meta.name || id,
      group: meta.group || '其他',
      featured: Boolean(meta.featured),
      keywords: Array.isArray(meta.keywords) ? meta.keywords : [],
      icon: meta.icon || (fs.existsSync(path.join(rootDir, 'assets', 'icons', `${id}.svg`)) ? `assets/icons/${id}.svg` : ''),
      docPath: docRel,
      skillDocPath,
      referenceRole: 'primary',
      previewLight,
      previewDark: meta.previewDark || '',
      sourceUrl: meta.sourceUrl || '',
      attribution: meta.attribution || '',
      localized: meta.localized || '',
      sections: extractSections(previewLight),
      markdown: fs.readFileSync(docPath, 'utf8'),
    });
  }
  return sortItems(items);
}

function scanStyles() {
  const stylesDir = path.join(rootDir, 'content', 'styles');
  if (!fs.existsSync(stylesDir)) return [];

  const items = [];
  for (const entry of fs.readdirSync(stylesDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const id = entry.name.replace(/\.md$/i, '');
    const docRel = `content/styles/${entry.name}`;
    const docPath = path.join(rootDir, docRel);

    const meta = readJsonIfExists(path.join(stylesDir, id, 'meta.json'));
    const previewLight = meta.previewLight || '';
    const mappedSource = sourcePathMap.get(docRel) || '';
    const skillDocPath = mappedSource.startsWith('skills/me-ui/')
      ? mappedSource.slice('skills/me-ui/'.length)
      : `styles/${entry.name}`;
    items.push({
      id: meta.id || id,
      name: meta.name || id,
      group: meta.group || '流派',
      featured: Boolean(meta.featured),
      keywords: Array.isArray(meta.keywords) ? meta.keywords : [],
      icon: meta.icon || (fs.existsSync(path.join(rootDir, 'assets', 'icons', `${id}.svg`)) ? `assets/icons/${id}.svg` : ''),
      docPath: docRel,
      skillDocPath,
      referenceRole: OPTIONAL_LAYOUT_IDS.has(id) ? 'layout' : 'primary',
      previewLight,
      previewDark: meta.previewDark || '',
      sourceUrl: meta.sourceUrl || '',
      attribution: meta.attribution || 'me-ui',
      localized: meta.localized || '',
      sections: extractSections(previewLight),
      markdown: fs.readFileSync(docPath, 'utf8'),
    });
  }
  return sortItems(items);
}

const data = {
  brands: scanBrands(),
  styles: scanStyles(),
};

const serialized = JSON.stringify(data).replace(/<\/script/gi, '<\\/script');
const output = `window.__WORKBENCH_DATA__ = ${serialized};\n`;

const outDir = path.join(rootDir, 'data');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'workbench-data.js');
fs.writeFileSync(outFile, output, 'utf8');

console.log(`Generated ${path.relative(rootDir, outFile)} (${data.brands.length} brands, ${data.styles.length} styles, ${Buffer.byteLength(output, 'utf8')} bytes)`);

await buildVisuals(data, rootDir);
