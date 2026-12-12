import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { chromePath, waitFor, withBrowser } from './browser.mjs';
import { verifyWorkspace } from './verify-workspace.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const screenshotDir = path.join(rootDir, '.tmp', 'verify-screenshots');

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function normalizeLf(text) {
  return text.replace(/\r\n/g, '\n');
}

function copyDirRecursive(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function runFormalBuild() {
  execFileSync(process.execPath,[path.join(rootDir,'node_modules','typescript','bin','tsc'),'--noEmit'],{cwd:rootDir,stdio:'inherit'});
  execFileSync(process.execPath, [path.join(__dirname, 'build.mjs')], {
    cwd: rootDir,
    stdio: 'inherit',
  });
  assert.ok(fs.existsSync(path.join(distDir, 'index.html')), 'dist/index.html missing');
  assert.ok(fs.existsSync(path.join(distDir, 'data', 'workbench-data.js')), 'dist/data/workbench-data.js missing');
  console.log('[PASS] Formal build (React + shadcn/ui -> dist/)');
}

function verifyStaticAndManifest() {
  const manifestPath = path.join(rootDir, 'assets', 'manifest.json');
  assert.ok(fs.existsSync(manifestPath), 'assets/manifest.json missing');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.ok(manifest.files.length >= 9, 'manifest should list at least 9 handed-over files');

  for (const item of manifest.files) {
    const localFile = path.join(rootDir, item.localPath);
    assert.ok(fs.existsSync(localFile), `Missing handed-over file: ${item.localPath}`);
    assert.equal(sha256File(localFile), item.sha256, `SHA-256 mismatch: ${item.localPath}`);
    const sourceFile = path.join(process.env.DESIGN_PREVIEW_SOURCE_REPO || manifest.sourceRepo, item.sourcePath);
    if (!item.localized && fs.existsSync(sourceFile)) {
      assert.equal(sha256File(sourceFile), item.sha256, `Source SHA-256 mismatch: ${item.sourcePath}`);
    }
  }

  for (const srcFile of ['App.tsx', 'components/Sidebar.tsx', 'components/Topbar.tsx', 'components/DocViewer.tsx']) {
    const code = fs.readFileSync(path.join(rootDir, 'src', srcFile), 'utf8');
    assert.ok(!/\bfetch\s*\(/.test(code), `${srcFile} must not call fetch()`);
    assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(code), `${srcFile} must not hardcode #hex colors`);
  }

  const dataJs = fs.readFileSync(path.join(distDir, 'data', 'workbench-data.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(dataJs, sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(distDir,'data','visuals.js'),'utf8'), sandbox);
  const data = sandbox.window.__WORKBENCH_DATA__;
  assert.ok(data && Array.isArray(data.brands) && data.brands.length >= 1, 'brands should have at least 1 entry');
  assert.ok(Array.isArray(data.styles) && data.styles.length >= 1, 'styles should have at least 1 entry');

  for (const item of [...data.brands, ...data.styles]) {
    if (item.previewLight) {
      assert.ok(item.visual?.thumb && fs.existsSync(path.join(distDir,item.visual.thumb)), 'No thumbnail for ' + item.id);
      assert.ok(item.visual.colors.length >= 4, 'Missing palette for ' + item.id);
    }
    if (item.previewDark) assert.ok(item.darkVisual, 'Missing dark tokens for ' + item.id);
    const docFile = path.join(distDir, item.docPath);
    assert.ok(fs.existsSync(docFile), `Missing docPath: ${item.docPath}`);
    const docText = fs.readFileSync(docFile, 'utf8');
    assert.equal(normalizeLf(item.markdown), normalizeLf(docText), `Inline markdown mismatch: ${item.id}`);
    if (item.icon) {
      assert.ok(fs.existsSync(path.join(distDir, item.icon)), `Missing icon for ${item.id}: ${item.icon}`);
    }
    if (item.previewLight) {
      assert.ok(fs.existsSync(path.join(distDir, item.previewLight)), `Missing previewLight for ${item.id}`);
    }
    if (item.previewDark) {
      assert.ok(fs.existsSync(path.join(distDir, item.previewDark)), `Missing previewDark for ${item.id}`);
    }
  }

  const stripeItem = data.brands.find((b) => b.id === 'stripe');
  assert.ok(stripeItem, 'stripe brand entry missing');
  const stripeDoc = fs.readFileSync(path.join(distDir, stripeItem.docPath), 'utf8');

  const brutalItem = data.styles.find((s) => s.id === 'neo-brutalist');
  assert.ok(brutalItem, 'neo-brutalist style entry missing');
  assert.equal(brutalItem.skillDocPath, 'styles/neo-brutalist.md', 'neo-brutalist skillDocPath mismatch');
  assert.equal(data.styles.filter((s) => s.referenceRole === 'layout').length, 15, 'Should classify exactly 15 optional layout references');
  for (const primaryLayoutId of ['scrollytelling', 'parallax-editorial', 'horizontal-gallery']) {
    const entry = data.styles.find((s) => s.id === primaryLayoutId);
    assert.equal(entry?.referenceRole, 'primary', `${primaryLayoutId} should retain primary reference capability`);
  }

  const linearItem = data.brands.find((b) => b.id === 'linear');
  assert.ok(linearItem, 'linear brand entry missing');
  assert.equal(linearItem.skillDocPath, 'brands/linear.app/DESIGN.md', 'linear skillDocPath mismatch');

  for (const variant of ['stripe.html', 'stripe-dark.html']) {
    const html = fs.readFileSync(path.join(distDir, 'assets', 'showcase', 'stripe', variant), 'utf8');
    assert.equal((html.match(/<section\b/gi) || []).length, 10, `${variant} should have 10 <section> blocks`);
    assert.ok(html.includes('<title>Stripe 设计系统解析</title>'), `${variant} title mismatch`);
  }

  const brutalHtml = fs.readFileSync(path.join(distDir, 'assets', 'showcase', 'styles', 'neo-brutalist', 'index.html'), 'utf8');
  assert.equal((brutalHtml.match(/<section\b/gi) || []).length, 10, 'neo-brutalist demo should have 10 <section> blocks');
  assert.ok(!/https?:\/\//i.test(brutalHtml), 'neo-brutalist demo must be offline without external links');

  console.log('[PASS] Static & manifest integrity checks');
  return stripeDoc;
}

async function verifyRepeatedSectionJump(client) {
  const frame = await waitFor(async () => {
    const { frameTree } = await client.send('Page.getFrameTree');
    return frameTree.childFrames?.find(({ frame }) => frame.url.endsWith('/stripe/stripe.html'))?.frame;
  });
  const { executionContextId } = await client.send('Page.createIsolatedWorld', { frameId: frame.id });
  const inPreview = (expression) => client.eval(expression, executionContextId);
  await waitFor(() => inPreview("document.readyState === 'complete' && !!document.querySelector('#radius h2')"));
  assert.equal(await client.eval("document.querySelector('#previewFrame').contentDocument === null"), true);

  const headingVisible = `(() => {
    const { top, bottom } = document.querySelector('#radius h2').getBoundingClientRect();
    return top >= 0 && bottom <= innerHeight;
  })()`;
  const clickRadius = () => client.eval("document.querySelector('#tocRail button[data-section-id=radius]').click()");
  await clickRadius();
  await waitFor(() => inPreview(headingVisible));
  await inPreview("window.scrollTo({top: 0, behavior: 'instant'})");
  assert.equal(await inPreview(headingVisible), false);
  await clickRadius();
  await waitFor(() => inPreview(headingVisible));
  console.log('[PASS] Repeated offline section jump with default Chrome file permissions');
}

async function runBrowserVerification(expectedDoc, { defaultFilePermissions = false } = {}) {
  assert.ok(fs.existsSync(chromePath), `Chrome not found at ${chromePath}`);
  fs.mkdirSync(screenshotDir, { recursive: true });

  const offlineRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'design preview dist '));
  copyDirRecursive(distDir, offlineRoot);

  try {
    await withBrowser(async (client) => {
    const entryUrl = pathToFileURL(path.join(offlineRoot, 'index.html')).href;
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await client.send('Page.navigate', { url: entryUrl });

    await waitFor(() => client.eval("document.querySelector('.cover img')?.naturalWidth > 0"));
    if (defaultFilePermissions) {
      await client.eval("Promise.all([...document.querySelectorAll('.cover img')].slice(0,9).map(img=>img.decode()))");
      const gallery = await client.send('Page.captureScreenshot', {format:'png'});
      fs.writeFileSync(path.join(screenshotDir,'gallery.png'), Buffer.from(gallery.data,'base64'));
    }

    // This scenario exercises Stripe even when other featured brands sort first.
    await waitFor(() => client.eval(`(() => {
      const stripe = Array.from(document.querySelectorAll('#navList button'))
        .find((button) => button.textContent.trim() === 'Stripe');
      if (!stripe) return false;
      stripe.click();
      return true;
    })()`));

    if (defaultFilePermissions) {
      await verifyRepeatedSectionJump(client);
      await verifyWorkspace(client, screenshotDir);
      return;
    }

    await waitFor(() =>
      client.eval(`(() => {
        const f = document.getElementById('previewFrame');
        const icon = document.querySelector('#navList [aria-current="page"] .nav-icon');
        return f?.contentDocument?.URL.endsWith('/stripe/stripe.html') && f.contentDocument.readyState === 'complete' && f.contentDocument.querySelectorAll('section').length === 10 && icon && icon.complete && icon.naturalWidth > 0;
      })()`)
    );

    const ac1 = await client.eval(`(async () => {
      const f = document.getElementById('previewFrame');
      const doc = f.contentDocument;
      await doc.fonts.ready;
      const fontsLoaded = Array.from(doc.fonts).some((font) => font.family.toLowerCase().includes('inter') && font.status === 'loaded');
      const img = doc.querySelector('img[src*="voltagent.png"]');
      const imgOk = Boolean(img && img.complete && img.naturalWidth > 0);
      const navCards = doc.querySelector('a[href="#cards"]');
      const beforeY = f.contentWindow.scrollY;
      navCards.click();
      const afterY = f.contentWindow.scrollY;
      const cardsRect = doc.getElementById('cards').getBoundingClientRect();
      f.contentWindow.scrollTo(0, 0);
      return {
        bodyBg: getComputedStyle(document.body).backgroundColor,
        title: document.getElementById('topbarTitle').textContent,
        iframeTitle: doc.title,
        sections: doc.querySelectorAll('section').length,
        fontsLoaded,
        imgOk,
        scrolled: afterY > beforeY && cardsRect.top < f.contentWindow.innerHeight,
        overflowDesktop: document.documentElement.scrollWidth <= window.innerWidth,
      };
    })()`);
    assert.equal(ac1.bodyBg, 'rgb(1, 1, 2)', 'Shell should use Linear dark canvas #010102');
    assert.equal(ac1.title, 'Stripe');
    assert.equal(ac1.iframeTitle, 'Stripe 设计系统解析');
    assert.equal(ac1.sections, 10);
    assert.equal(ac1.fontsLoaded, true);
    assert.equal(ac1.imgOk, true);
    assert.equal(ac1.scrolled, true);
    assert.equal(ac1.overflowDesktop, true);

    // Copy selection prompt check
    const copiedPrompt = await client.eval(`(async () => {
      let captured = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async (t) => { captured = t; } },
      });
      document.getElementById('btnCopyPrompt').click();
      await new Promise(r=>setTimeout(r,50));
      document.getElementById('composer-copy').click();
      await new Promise(r=>setTimeout(r,50));
      document.querySelector('[aria-label="关闭组合选型"]').click();
      return captured;
    })()`);
    assert.ok(copiedPrompt.includes('$me-ui') && !copiedPrompt.includes('$0-plan'));
    assert.ok(copiedPrompt.includes('Stripe'), 'Selection prompt should include Stripe');
    assert.ok(copiedPrompt.includes('品牌蓝本'), 'Selection prompt should include 品牌蓝本');
    assert.ok(copiedPrompt.includes('me-ui: brands/stripe/DESIGN.md'), 'Selection prompt should include skillDocPath');
    assert.ok(copiedPrompt.includes('不改项目') && copiedPrompt.includes('浅色'));

    const shotLight = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'desktop-1440-light.png'), Buffer.from(shotLight.data, 'base64'));

    // Floating TOC check: default open on desktop, topbar btnToggleToc closes to bottom-right pill, pill re-opens
    const tocCount = await client.eval(`document.querySelectorAll('#tocRail button[data-section-id]').length`);
    assert.equal(tocCount, 10, 'Floating TOC should default open with 10 sections for Stripe');
    await client.eval(`document.querySelector('#tocRail button[data-section-id="cards"]').click()`);
    assert.equal(await client.eval(`Boolean(document.getElementById('tocRail'))`), true, 'TOC stays open when jumping');
    await client.eval(`document.getElementById('btnToggleToc').click()`);
    assert.equal(await client.eval(`!document.getElementById('tocRail') && Boolean(document.getElementById('btnFloatingToc'))`), true, 'Closing TOC should collapse to bottom-right pill');
    await client.eval(`document.getElementById('btnFloatingToc').click()`);
    assert.equal(await client.eval(`Boolean(document.getElementById('tocRail'))`), true, 'Clicking pill should re-open TOC');

    // Desktop sidebar collapse/expand check
    const searchPlaceholder = await client.eval(`document.getElementById('sidebarSearch').getAttribute('placeholder')`);
    assert.equal(searchPlaceholder, null, 'Search input should not have placeholder text');
    await client.eval(`document.getElementById('btnCollapseSidebar').click()`);
    await waitFor(() => client.eval(`Boolean(document.getElementById('btnExpandSidebar'))`));
    const shotCollapsed = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'desktop-1440-collapsed.png'), Buffer.from(shotCollapsed.data, 'base64'));
    await client.eval(`document.getElementById('btnExpandSidebar').click()`);
    await waitFor(() => client.eval(`!document.getElementById('btnExpandSidebar')`));

    // Desktop viewport switcher check (390px mobile frame)
    await client.eval(`document.getElementById('btnViewportMobile').click()`);
    await new Promise((r) => setTimeout(r, 250));
    const frameWidth = await client.eval(`document.getElementById('previewStageFrame').getBoundingClientRect().width`);
    assert.equal(Math.round(frameWidth), 390, 'Mobile viewport switcher should resize stage frame to 390px');
    const shotViewportMobile = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'desktop-1440-viewport-mobile.png'), Buffer.from(shotViewportMobile.data, 'base64'));
    await client.eval(`document.getElementById('btnViewportDesktop').click()`);
    await new Promise((r) => setTimeout(r, 250));

    // Favorite toggle & filter check
    await client.eval(`document.getElementById('btnToggleFavorite').click()`);
    const favPressed = await client.eval(`document.getElementById('btnToggleFavorite').getAttribute('aria-pressed')`);
    assert.equal(favPressed, 'true', 'Favorite button should be pressed');
    const favTabText = await client.eval(`document.getElementById('btnFilterFavorites').textContent`);
    assert.ok(favTabText.includes('收藏 (1)'), 'Favorites tab should show count 1');
    await client.eval(`document.getElementById('btnFilterFavorites').click()`);
    const favNavText = await client.eval(`document.getElementById('navList').textContent`);
    assert.ok(favNavText.includes('Stripe'), 'Favorites list should contain Stripe');
    await client.eval(`document.getElementById('btnToggleFavorite').click()`);
    const emptyFavText = await client.eval(`document.getElementById('navList').textContent`);
    assert.ok(emptyFavText.includes('暂无收藏条目'), 'Empty favorites should show empty hint');
    await client.eval(`document.getElementById('btnFilterAll').click()`);

    // Search filter check
    await client.eval(`(() => {
      const input = document.getElementById('sidebarSearch');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'not-exist-xyz');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    const emptySearchText = await client.eval(`document.getElementById('navList').textContent`);
    assert.ok(emptySearchText.includes('无匹配条目'), 'Search should show empty match state');
    await client.eval(`document.querySelector('#navList button')?.click()`);
    const restoredCount = await client.eval(`document.querySelectorAll('#navList button[aria-current="page"]').length`);
    assert.equal(restoredCount, 1, 'Clearing search should restore Stripe item');

    // AC-2 & AC-3
    const initialTargets = (await client.send('Target.getTargets')).targetInfos.filter((t) => t.type === 'page').length;
    await client.eval(`document.getElementById('btnThemeDark').click()`);
    await waitFor(() =>
      client.eval(`(() => {
        const f = document.getElementById('previewFrame');
        return f && f.getAttribute('src').includes('stripe-dark.html') && f.contentDocument && f.contentDocument.readyState === 'complete';
      })()`)
    );
    const shotDark = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'desktop-1440-dark.png'), Buffer.from(shotDark.data, 'base64'));

    await client.eval(`document.getElementById('btnViewDoc').click()`);
    await waitFor(() => client.eval(`Boolean(document.getElementById('docContent'))`));
    const docState = await client.eval(`(() => ({
      themeHidden: !document.getElementById('themeGroup'),
      docText: document.getElementById('docContent').textContent,
    }))()`);
    assert.equal(docState.themeHidden, true);
    assert.equal(normalizeLf(docState.docText), normalizeLf(expectedDoc));

    const shotDoc = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'desktop-1440-doc.png'), Buffer.from(shotDoc.data, 'base64'));

    const clipResult = await client.eval(`(async () => {
      let copied = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async (t) => { copied = t; } },
      });
      document.getElementById('btnCopyDoc').click();
      await new Promise((r) => setTimeout(r, 50));
      const okStatus = document.getElementById('copyStatus').textContent;

      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async () => { throw new Error('Denied'); } },
      });
      document.getElementById('btnCopyDoc').click();
      await new Promise((r) => setTimeout(r, 50));
      const failStatus = document.getElementById('copyStatus').textContent;
      const selected = window.getSelection().toString();
      return { copied, okStatus, failStatus, selected };
    })()`);
    assert.equal(normalizeLf(clipResult.copied), normalizeLf(expectedDoc));
    assert.ok(clipResult.okStatus.includes('已复制'));
    assert.ok(clipResult.failStatus.includes('受限') || clipResult.failStatus.includes('手工'));
    assert.equal(normalizeLf(clipResult.selected).trimEnd(), normalizeLf(expectedDoc).trimEnd());

    await client.eval(`document.getElementById('btnViewPreview').click()`);
    await waitFor(() => client.eval(`Boolean(document.getElementById('previewFrame'))`));
    const backToDark = await client.eval(`(() => ({
      src: document.getElementById('previewFrame').getAttribute('src'),
      darkPressed: document.getElementById('btnThemeDark').getAttribute('aria-pressed'),
    }))()`);
    assert.ok(backToDark.src.includes('stripe-dark.html'));
    assert.equal(backToDark.darkPressed, 'true');

    await client.eval(`document.getElementById('btnThemeLight').click()`);
    const afterTargets = (await client.send('Target.getTargets')).targetInfos.filter((t) => t.type === 'page').length;
    assert.equal(afterTargets, initialTargets);

    // Unified library: no separate catalog toggle, global search finds Neo-Brutalist directly
    assert.equal(await client.eval(`!document.getElementById('btnCatalogBrands')`), true, 'Separate catalog toggle should be removed');
    await client.eval(`(() => {
      const input = document.getElementById('sidebarSearch');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, '新野兽派');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await client.eval(`document.querySelector('#navList button')?.click()`);
    await waitFor(() =>
      client.eval(`(() => {
        const f = document.getElementById('previewFrame');
        const icon = document.querySelector('#navList .nav-icon');
        return f?.contentDocument?.URL.split('#')[0].endsWith('/styles/neo-brutalist/index.html') && f.contentDocument.readyState === 'complete' && icon && icon.complete && icon.naturalWidth > 0;
      })()`)
    );
    const styleCheck = await client.eval(`(() => ({
      title: document.getElementById('topbarTitle').textContent,
      themeHidden: !document.getElementById('themeGroup'),
      iframeSections: document.getElementById('previewFrame').contentDocument.querySelectorAll('section').length,
    }))()`);
    assert.equal(styleCheck.title, '新野兽派');
    assert.equal(styleCheck.themeHidden, true);
    assert.equal(styleCheck.iframeSections, 10);

    const shotStyle = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'desktop-1440-style-brutalist.png'), Buffer.from(shotStyle.data, 'base64'));

    const copiedStylePrompt = await client.eval(`(async () => {
      let captured = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async (t) => { captured = t; } },
      });
      document.getElementById('btnCopyPrompt').click();
      await new Promise(r=>setTimeout(r,50));
      document.getElementById('composer-copy').click();
      await new Promise(r=>setTimeout(r,50));
      document.querySelector('[aria-label="关闭组合选型"]').click();
      return captured;
    })()`);
    assert.ok(copiedStylePrompt.includes('风格蓝本'), 'Style selection prompt should include 风格蓝本');
    assert.ok(copiedStylePrompt.includes('$me-ui') && copiedStylePrompt.includes('不改项目'));
    assert.ok(copiedStylePrompt.includes('me-ui: styles/neo-brutalist.md'), 'Style selection prompt should include me-ui: styles/neo-brutalist.md');
    assert.ok(!copiedStylePrompt.includes('me-style'), 'Style selection prompt must not reference retired me-style');

    await client.eval(`(() => {
      const input = document.getElementById('sidebarSearch');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, '便当盒布局');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await client.eval(`document.querySelector('#navList button')?.click()`);
    await waitFor(() => client.eval(`document.getElementById('topbarTitle').textContent === '便当盒布局'`));
    const copiedLayoutPrompt = await client.eval(`(async () => {
      let captured = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async (t) => { captured = t; } },
      });
      document.getElementById('btnCopyPrompt').click();
      await new Promise(r=>setTimeout(r,50));
      document.getElementById('composer-copy').click();
      await new Promise(r=>setTimeout(r,50));
      document.querySelector('[aria-label="关闭组合选型"]').click();
      return captured;
    })()`);
    assert.ok(copiedLayoutPrompt.includes('布局参考'), 'Layout prompt should include 布局参考');
    assert.ok(copiedLayoutPrompt.includes('me-ui: styles/bento-grid.md'), 'Layout prompt should include me-ui: styles/bento-grid.md');
    assert.ok(copiedLayoutPrompt.includes('不改项目') && !copiedLayoutPrompt.includes('请填写'));
    assert.ok(!copiedLayoutPrompt.includes('唯一主参考'), 'Layout prompt must not claim 唯一主参考');

    await client.eval(`document.querySelector('button[aria-label="清空搜索"]')?.click()`);
    await client.eval(`(() => {
      const btn = Array.from(document.querySelectorAll('#navList button')).find((b) => b.textContent.trim() === 'Stripe');
      btn?.click();
    })()`);
    await waitFor(() =>
      client.eval(`(() => {
        const f = document.getElementById('previewFrame');
        return f && f.getAttribute('src').includes('stripe.html') && f.contentDocument && f.contentDocument.readyState === 'complete';
      })()`)
    );

    // AC-4: Keyboard Tab traversal
    await client.eval(`document.getElementById('btnFilterAll').focus()`);
    for (let i = 0; i < 4; i++) {
      await client.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      await client.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    }
    const focusInfo = await client.eval(`(() => {
      const el = document.activeElement;
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        inViewport: rect.width > 0 && rect.top >= 0 && rect.bottom <= window.innerHeight,
      };
    })()`);
    assert.ok(focusInfo.tag === 'BUTTON' || focusInfo.tag === 'INPUT');
    assert.equal(focusInfo.inViewport, true);

    // Mobile 390px
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await new Promise((r) => setTimeout(r, 250));
    const mobileLightOk = await client.eval(`document.documentElement.scrollWidth <= window.innerWidth`);
    assert.equal(mobileLightOk, true);

    const shotMobile = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'mobile-390-light.png'), Buffer.from(shotMobile.data, 'base64'));

    await client.eval(`document.getElementById('btnMenu').click()`);
    await new Promise((r) => setTimeout(r, 250));
    const shotDrawer = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'mobile-390-drawer.png'), Buffer.from(shotDrawer.data, 'base64'));

    await client.eval(`window.__WORKBENCH_TEST_HOOK__.simulateEmptyStyles()`);
    await waitFor(() => client.eval(`Boolean(document.getElementById('stylesEmpty'))`));
    await client.eval(`document.getElementById('btnBackBrands').click()`);
    await waitFor(() => client.eval(`document.getElementById('topbarTitle').textContent === 'Stripe'`));

    await client.eval(`window.__WORKBENCH_TEST_HOOK__.simulateMissingPreview()`);
    await waitFor(() => client.eval(`Boolean(document.getElementById('previewMissing'))`));
    await client.eval(`document.getElementById('btnMissingToDoc').click()`);
    await waitFor(() => client.eval(`Boolean(document.getElementById('docView'))`));

    console.log('[PASS] Offline & dual-viewport browser verification (AC-1 ~ AC-5)');
    }, defaultFilePermissions);
  } finally {
    try { fs.rmSync(offlineRoot, { recursive: true, force: true }); } catch (_e) {}
  }
}

runFormalBuild();
execFileSync(process.execPath,[path.join(__dirname,'selection.mjs')],{cwd:rootDir,stdio:'inherit'});
const expectedDoc = verifyStaticAndManifest();
await runBrowserVerification(expectedDoc, { defaultFilePermissions: true });
await runBrowserVerification(expectedDoc);
