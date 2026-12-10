import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { brandSpec } from './catalog-brands.mjs';
import { styleIcon, styleSpec } from './catalog-styles.mjs';
import { renderPreview } from './catalog-template.mjs';

const args = process.argv.slice(2);
const checkOnly = args.length === 1 && args[0] === '--check';
if (args.length && !checkOnly) throw new Error('用法：node scripts/import-catalog.mjs [--check]');
const start = performance.now();
const project = fileURLToPath(new URL('../', import.meta.url));
const manifestFile = path.join(project, 'assets/manifest.json');
const previousManifest = fs.readFileSync(manifestFile, 'utf8');
const manifest = JSON.parse(previousManifest);
const registered = new Map(manifest.files.map(file => [file.localPath, file]));
const planned = new Map();
const stats = { brands: 0, styles: 0, skipped: 0, dark: 0 };
const categories = { minimal: '极简', modern: '现代', retro: '复古', expressive: '表现' };
const brandSource = 'skills/me-ui/preview.html';
const styleSource = 'skills/me-ui/preview.html';

function readSource(relativePath) {
  const target = path.join(process.env.DESIGN_PREVIEW_SOURCE_REPO || manifest.sourceRepo, relativePath);
  if (!fs.existsSync(target)) {
    if (relativePath.endsWith('preview.html')) {
      throw new Error(`旧版 ${relativePath} 已退役；新增条目请按 .specs/content-contract.md 直接接入。`);
    }
    throw new Error(`找不到源仓库文件：${relativePath}`);
  }
  return fs.readFileSync(target);
}

function catalog(relativePath, variable) {
  const html = readSource(relativePath).toString('utf8');
  const line = html.split(/\r?\n/).find(line => line.trimStart().startsWith('const ' + variable + ' ='));
  if (!line) throw new Error('未找到目录变量 ' + variable + '：' + relativePath);
  return JSON.parse(line.slice(line.indexOf('=') + 1).trim().replace(/;$/, ''));
}

function slug(input) {
  const id = input.replaceAll('.', '-');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error('无效目录标识：' + input);
  return id;
}

function queue(localPath, sourcePath, content, derived = false) {
  if (planned.has(localPath)) throw new Error('多个条目使用同一路径：' + localPath);
  const bytes = Buffer.isBuffer(content) ? content : Buffer.from(content);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const record = { sourcePath, localPath, bytes: bytes.length, sha256 };
  if (derived) Object.assign(record, { relationship: 'derived', localized: 'zh-CN' });
  const existing = registered.get(localPath);
  if (existing && (existing.sha256 !== sha256 || existing.sourcePath !== sourcePath)) {
    throw new Error('与已登记资产冲突：' + localPath);
  }
  const absolutePath = path.join(project, localPath);
  const exists = fs.existsSync(absolutePath);
  if (exists && !fs.readFileSync(absolutePath).equals(bytes)) {
    throw new Error('保留已有文件，导入中止：' + localPath);
  }
  planned.set(localPath, { absolutePath, bytes, record, exists });
}

function brandIcon(name, color) {
  const parts = name.match(/[a-z0-9]+/gi) || [];
  const initials = (parts.length > 1 ? parts[0][0] + parts[1][0] : (parts[0] || '').slice(0, 2)).toUpperCase();
  const hex = color.replace(/^#/, '');
  const full = hex.length === 3 ? [...hex].map(digit => digit + digit).join('') : hex;
  const linear = [0, 2, 4].map(offset => {
    const channel = parseInt(full.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const ink = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722 > 0.179 ? '#000' : '#fff';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">' +
    '<rect width="24" height="24" fill="' + color + '"/>' +
    '<text x="12" y="16" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="' +
    ink + '">' + initials + '</text></svg>\n';
}

const curatedBrands = new Set(['airbnb', 'apple', 'claude', 'figma', 'linear', 'notion',
  'posthog', 'raycast', 'shopify', 'stripe', 'supabase', 'vercel']);
const differences = [];
let checkedPages = 0;

// The outer directory uses the light page's section IDs for both themes.
function checkSectionTargets(meta, metaPath) {
  if (!meta.previewLight) {
    differences.push(metaPath + '：缺少默认预览页');
    return;
  }
  let lightIds;
  for (const file of [meta.previewLight, meta.previewDark].filter(Boolean)) {
    const target = path.join(project, file);
    if (!fs.existsSync(target)) {
      differences.push(file + '：预览文件不存在');
      continue;
    }
    const html = fs.readFileSync(target, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const sections = [...html.matchAll(/<section\b([^>]*)>/gi)];
    const ids = sections.map(([, attrs]) => attrs.match(/\sid=["']([^"']+)["']/i)?.[1]?.trim());
    const flat = [...html.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/gi)];
    const allIds = [...html.matchAll(/<[a-z][^>]*?\sid=["']([^"']+)["'][^>]*>/gi)].map(match => match[1]);
    if (ids.length !== 10 || ids.some(id => !id || allIds.filter(value => value === id).length !== 1)
        || flat.length !== 10) {
      differences.push(file + '：需要十个独立章节，每章有唯一 ID');
    }
    if (lightIds && ids.join('\n') !== lightIds.join('\n')) differences.push(file + '：章节 ID 或顺序与默认主题不同');
    lightIds = ids;
  }
}

function prepare(entry, isStyle) {
  const id = slug(isStyle ? entry.slug : entry.id);
  const folder = 'content/' + (isStyle ? 'styles/' : 'brands/') + id;
  const metaPath = folder + '/meta.json';
  const localMeta = path.join(project, metaPath);
  const docPath = isStyle ? folder + '.md' : folder + '/DESIGN.md';
  let listed;
  if (checkOnly) {
    if (!fs.existsSync(path.join(project, docPath))) differences.push(docPath + '：缺少上架原文');
    if (!fs.existsSync(localMeta)) {
      differences.push(metaPath + '：缺少上架元数据');
    } else {
      try {
        listed = JSON.parse(fs.readFileSync(localMeta, 'utf8'));
        if (listed?.id !== id) differences.push(metaPath + '：上架 ID 与源目录不一致，应为 ' + id);
      } catch (error) {
        differences.push(metaPath + '：无法读取元数据，' + error.message);
      }
    }
    if (listed) checkSectionTargets(listed, metaPath);
    if (isStyle ? id === 'neo-brutalist' : curatedBrands.has(id)) return;
  } else if (fs.existsSync(localMeta)) {
    stats.skipped++;
    return;
  }

  const sourcePage = isStyle ? styleSource : brandSource;
  const sourceDoc = isStyle ? 'skills/me-ui/styles/' + id + '.md' : 'skills/me-ui/brands/' + entry.dir + '/DESIGN.md';
  const original = readSource(sourceDoc);
  const markdown = original.toString('utf8');
  const demo = 'assets/showcase/' + (isStyle ? 'styles/' : '') + id;
  const icon = 'assets/icons/' + id + '.svg';
  const spec = isStyle
    ? { light: styleSpec(entry, markdown), summary: entry.description, keywords: entry.keywords.split(/\s+/) }
    : brandSpec({ ...entry, id }, markdown);
  const meta = {
    id, name: entry.name, group: isStyle ? categories[entry.category] : spec.group,
    featured: Boolean(entry.featured), keywords: spec.keywords, icon,
    previewLight: demo + '/index.html', previewDark: spec.dark ? demo + '/dark.html' : '',
    sourceUrl: isStyle ? 'https://www.stylekit.top/zh/styles/' + id : 'https://getdesign.md/' + entry.dir + '/design-md',
    attribution: isStyle ? 'me-ui / StyleKit' : 'VoltAgent', localized: 'zh-CN',
  };

  let cover = '';
  if (isStyle) {
    const sourceCover = 'skills/me-ui/covers/' + id + '.svg';
    const bytes = readSource(sourceCover);
    cover = bytes[0] === 0xff && bytes[1] === 0xd8 ? 'cover.jpg' : 'cover.svg';
    if (!checkOnly) queue(demo + '/' + cover, sourceCover, bytes);
  }
  const page = { ...meta, summary: spec.summary };
  if (checkOnly && listed && (listed.previewLight !== meta.previewLight || listed.previewDark !== meta.previewDark)) {
    differences.push(metaPath + '：上架的预览路径与模板输出不一致');
  }
  const previews = [[meta.previewLight, renderPreview(page, spec.light, { cover })]];
  if (spec.dark) previews.push([meta.previewDark, renderPreview(page, spec.dark, { dark: true })]);
  for (const [file, html] of previews) {
    if (checkOnly) {
      checkedPages++;
      const target = path.join(project, file);
      if (!fs.existsSync(target)) differences.push(file + '：缺少批量预览页');
      else if (fs.readFileSync(target, 'utf8') !== html) differences.push(file + '：内容与当前模板生成结果不同');
    } else {
      queue(file, isStyle ? sourcePage : sourceDoc, html, true);
    }
  }
  if (checkOnly) return;

  queue(docPath, sourceDoc, original);
  // Reuse an existing official mark. Identical generated marks may be left
  // by an interrupted import and still need their manifest entry.
  const mark = isStyle ? styleIcon(entry) : brandIcon(entry.name, spec.markColor);
  const iconPath = path.join(project, icon);
  if (!fs.existsSync(iconPath) || fs.readFileSync(iconPath).equals(Buffer.from(mark))) {
    queue(icon, sourcePage, mark, true);
  }
  const license = isStyle ? 'LICENSE' : 'showcase/stripe-assets/VoltAgent-LICENSE.txt';
  const localLicense = path.join(project, 'assets/showcase/stripe/stripe-assets/VoltAgent-LICENSE.txt');
  const licenseBytes = !isStyle && fs.existsSync(localLicense) ? fs.readFileSync(localLicense) : readSource(license);
  queue(demo + '/LICENSE.txt', license, licenseBytes);
  if (spec.dark) stats.dark++;
  queue(metaPath, sourcePage, JSON.stringify(meta, null, 2) + '\n', true);
  stats[isStyle ? 'styles' : 'brands']++;
}

// Publish payloads first, the manifest second, and metadata last. A retry can
// reuse identical files left by an interruption without replacing a curated entry.
function writeAsset(file) {
  if (file.exists) return;
  fs.mkdirSync(path.dirname(file.absolutePath), { recursive: true });
  const tempFile = file.absolutePath + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(tempFile, file.bytes, { flag: 'wx' });
    fs.linkSync(tempFile, file.absolutePath);
  } finally {
    if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
  }
}

function checkUnexpected(entries, isStyle) {
  const expected = new Set(entries.map(entry => slug(isStyle ? entry.slug : entry.id)));
  const directory = isStyle ? 'content/styles' : 'content/brands';
  for (const item of fs.readdirSync(path.join(project, directory), { withFileTypes: true })) {
    const file = directory + '/' + item.name;
    if (isStyle ? !item.isFile() || !item.name.endsWith('.md')
      : !item.isDirectory() || !fs.existsSync(path.join(project, file, 'DESIGN.md'))) continue;
    const id = isStyle ? item.name.slice(0, -3) : item.name;
    if (!expected.has(id)) differences.push(file + '：源目录中没有这个上架条目');
  }
}

const brands = catalog(brandSource, 'BRANDS');
const styles = catalog(styleSource, 'STYLES');
for (const entry of brands) prepare(entry, false);
for (const entry of styles) prepare(entry, true);
if (checkOnly) {
  checkUnexpected(brands, false);
  checkUnexpected(styles, true);
  if (differences.length) {
    console.error(differences.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('只读校验通过：' + brands.length + ' 个品牌，' + styles.length + ' 个流派，' +
      checkedPages + ' 个批量预览页与当前模板一致。');
  }
} else {
  for (const [localPath, file] of planned) {
    if (!localPath.endsWith('/meta.json')) writeAsset(file);
  }
  const records = [...planned.values()].map(file => file.record).filter(record => !registered.has(record.localPath));
  if (records.length) {
    if (fs.readFileSync(manifestFile, 'utf8') !== previousManifest) throw new Error('资产清单已被其他操作更新，请重跑导入。');
    manifest.files.push(...records);
    const tempFile = manifestFile + '.' + randomUUID() + '.tmp';
    try {
      fs.writeFileSync(tempFile, JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' });
      fs.renameSync(tempFile, manifestFile);
    } finally {
      if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
    }
  }
  for (const [localPath, file] of planned) {
    if (localPath.endsWith('/meta.json')) writeAsset(file);
  }
  console.log('新增品牌 ' + stats.brands + '，流派 ' + stats.styles + '，深色副页 ' + stats.dark +
    '；跳过已有条目 ' + stats.skipped + '，新增登记 ' + records.length +
    ' 个文件。耗时 ' + ((performance.now() - start) / 1000).toFixed(2) + ' 秒。');
}
