import { rank } from '../src/selection/rank.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const snapshot = path.join(root, 'src', 'selection');
const upstream = process.env.ME_UI_SOURCE || path.resolve(root, '..', '0', 'skills', 'me-ui');
const read = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const checkSource = process.env.ME_UI_SOURCE || fs.existsSync(path.resolve(root, '..', '0'));
const index = JSON.parse(read(path.join(snapshot, 'selection.json')));
if (checkSource) {
  const paths = fs.globSync(['brands/*/DESIGN.md', 'styles/*.md'], { cwd: upstream });
  assert.deepEqual(paths.map(p => p.replaceAll('\\', '/')).sort(), index.map(row => row.path).sort(), 'me-ui blueprint paths');
} else {
  console.warn('[SKIP] me-ui source unavailable. Set ME_UI_SOURCE to verify blueprint paths and text.');
}
const ids = new Map(index.map((r) => [r.key, r]));
assert.equal(ids.size, index.length);
const inline = read(path.join(root, 'data', 'workbench-data.js')).trim();
const content = JSON.parse(inline.slice(inline.indexOf('{'), inline.lastIndexOf('}') + 1));
assert.equal(index.length, content.brands.length + content.styles.length);
for (const [kind, items] of Object.entries(content))
  for (const item of items) {
    const row = ids.get(kind + ':' + item.id);
    assert.equal(row.name, item.name);
    if (row.role === 'primary') assert.equal(rank(index, row.name).candidates[0]?.row.key, row.key, row.name);
    if (row.strengths.includes('动效')) assert.ok(row.traits.includes('动效'));
    assert.equal(row.role, item.referenceRole);
    assert.equal(row.path, item.skillDocPath);
    assert.equal(row.themes.length, item.previewDark ? 2 : 1);
    assert.ok(row.caution && row.strengths.length && row.scenes.length && row.traits.length);
    for (const id of row.layouts) assert.equal(ids.get('styles:' + id)?.role, 'layout');
    if (checkSource)
      assert.ok(
        read(path.join(upstream, row.path)).trim() === item.markdown.replace(/\r\n/g, '\n').trim(),
        'Content drift: ' + row.path,
      );
  }
const monitor = rank(index, '服务器监控后台，节点列表和流量图表，紧凑，深浅双主题，不要渐变').candidates;
assert.deepEqual(
  monitor.map(({ row }) => row.key),
  ['brands:posthog', 'brands:linear', 'brands:supabase', 'brands:shopify', 'brands:vercel', 'brands:sentry', 'brands:mercury'],
);
assert.ok(
  monitor.every(({ row }) => row.role === 'primary' && row.themes.length === 2 && !row.traits.includes('渐变')),
);
for (const [input, key] of [
  ['订阅商城', 'brands:stripe'],
  ['订单后台 批量发货', 'brands:shopify'],
  ['AI 对话', 'brands:claude'],
  ['横滚画廊', 'styles:horizontal-gallery'],
]) {
  assert.equal(rank(index, input).candidates[0]?.row.key, key, input);
}
for (const input of ['仪表盘布局', 'Stripe 不要渐变', '深浅双主题，禁止深色', '无匹配的文字'])
  assert.equal(rank(index, input).candidates.length, 0, input);
assert.ok(rank(index, '不要渐变的简洁后台').candidates.length);
for (const query of ['监控后台，不要深色和浅色', '参考 Linear，采用仪表盘布局，禁止仪表盘布局'])
  assert.equal(rank(index, query).candidates.length, 0);
for (const query of ['监控后台，数据密集，双主题', '后台需要支持暗黑模式和浅色模式'])
  assert.ok(rank(index, query).candidates.length);
assert.ok(rank(index, '订阅商城，禁用 Stripe').candidates.every((c) => c.row.name !== 'Stripe'));
for (const name of ['Apple', 'Linear', 'Notion', 'Stripe']) {
  for (const label of [name, name + ' 风格']) {
    const result = rank(index, '监控后台，禁止 ' + label);
    assert.ok(result.candidates.length && !result.candidates.some(({ row }) =>
      row.name === name || row.name === name + ' 风格'), label);
    assert.ok(result.constraints.includes('排除' + name) && result.constraints.includes('排除' + name + ' 风格'));
  }
}
for (const input of ['双主题', '紧凑', '浅色仪表盘布局', '深色固定侧边栏布局']) {
  assert.equal(rank(index, input).candidates.length, 0, input);
}
const dark = rank(index, '订阅商城，不能用渐变且要深色也不要动效');
assert.equal(dark.theme, '深色');
assert.ok(dark.candidates.length && dark.candidates.every(({ row }) =>
  row.themes.includes('深色') && !row.traits.some((t) => ['动效', '渐变'].includes(t))));
assert.ok(rank(index, '订阅商城，不要大面积的渐变').candidates.every((c) => !c.row.traits.includes('渐变')));
assert.ok(rank(index, '霓虹，禁止动效').candidates.every((c) => !c.row.strengths.includes('动效')));
console.log('[PASS] Local selection index, roles, hard constraints and natural-language fixtures');
if (checkSource) console.log('[PASS] me-ui blueprint paths and text:', index.length);
