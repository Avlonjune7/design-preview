import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { waitFor } from './browser.mjs';
import { rank } from '../src/selection/rank.mjs';

async function exerciseSample(client, mode) {
  const checks = {
    shop: `document.querySelector('[data-product]').click();
           document.querySelector('#view-bag').click();
           return document.querySelector('#bag-count').textContent==='1' && document.querySelector('#shopping-bag').open`,
    admin: `const input=document.querySelector('#order-search');
            input.value='no-match'; input.dispatchEvent(new Event('input'));
            return !document.querySelector('[data-order]:not([hidden])') && document.querySelector('#orders-count').textContent==='没有匹配的订单'`,
    monitor: `document.querySelector('[data-range=week]').click();
              return document.querySelector('#response').textContent==='204 ms'`,
  };
  const expression = '(() => {' + checks[mode] + '})()';
  // Sandboxed srcdoc can run in a separate process, depending on Chrome's isolation mode.
  const targets = (await client.send('Target.getTargets')).targetInfos.filter(
    (t) => t.type === 'iframe' && t.url === 'about:srcdoc',
  );
  if (targets.length) {
    assert.equal(targets.length, 2);
    for (const { targetId } of targets) {
      const { sessionId } = await client.send('Target.attachToTarget', { targetId, flatten: true });
      try {
        assert.equal(await client.eval(expression, undefined, sessionId), true, mode);
      } finally {
        await client.send('Target.detachFromTarget', { sessionId });
      }
    }
  } else {
    const { frameTree } = await client.send('Page.getFrameTree');
    const frames = frameTree.childFrames.filter((f) => f.frame.url === 'about:srcdoc');
    assert.equal(frames.length, 2);
    for (const { frame } of frames) {
      const { executionContextId } = await client.send('Page.createIsolatedWorld', { frameId: frame.id });
      assert.equal(await client.eval(expression, executionContextId), true, mode);
    }
  }
}

// Exercise the user-facing offline bundle under Chrome's default file permissions.
export async function verifyWorkspace(client, dir) {
  const run = (expression) => client.eval(expression);
  const click = (selector) => run('document.querySelector(' + JSON.stringify(selector) + ').click()');
  const input = (selector, value) =>
    run(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el),'value').set;
    setter.call(el,${JSON.stringify(value)});
    el.dispatchEvent(new Event(el.tagName==='SELECT'?'change':'input', {bubbles:true}));
  })()`);
  const wait = (expression) => waitFor(() => run(expression).catch(() => false));
  const size = (width) =>
    client.send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
  const shot = async (name) => {
    const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(dir, name + '.png'), Buffer.from(data, 'base64'));
  };
  const check = async (expression) => assert.ok(await run(expression), expression);
  const key = (key) =>
    run(
      `document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:${JSON.stringify(key)},bubbles:true,cancelable:true}))`,
    );
  await click('#backGallery');
  await wait('!!document.querySelector("#gallery")');
  await check(`document.querySelectorAll('.gallery-item').length === 235`);
  await run(
    `Promise.all([...document.querySelectorAll('.cover img')].map(img=>{img.loading='eager';return img.decode()}))`,
  );
  await click('#btnFilterLayout');
  await check(`document.querySelectorAll('.gallery-item').length === 15`);
  await click('#btnFilterStyle');
  await check(`document.querySelectorAll('.gallery-item').length === 136`);
  await click('#btnFilterAll');
  await key('/');
  await wait("document.activeElement.id==='sidebarSearch'");
  for (const [term, name] of [
    ['商城', 'Shopify'],
    ['管理后台 深色', 'Linear'],
    ['暗黑学院风', '暗黑学院风'],
    ['清爽电商', '清爽电商'],
  ]) {
    await input('#sidebarSearch', term);
    await check("document.querySelector('#navList').textContent.includes(" + JSON.stringify(name) + ')');
  }
  await input('#sidebarSearch', '');
  await click('#toggleFacets');
  await input('.facet select', '商城');
  await check("document.querySelector('#navList').textContent.includes('Shopify')");
  await input('.facet select', '');
  await click('#toggleFacets');
  await run(
    `Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}})`,
  );
  await click('.gallery-item .palette button');
  await check('/^#[a-f0-9]{6}$/i.test(window.copied)');
  await click('[data-item="brands:stripe"] .gallery-meta .tool');
  await click('[data-item="brands:posthog"] .cover');
  await run("document.querySelector('#btnToggleFavorite').focus()");
  await key('f');
  await check("document.querySelector('#btnToggleFavorite').getAttribute('aria-pressed')==='true'");
  await key('f');
  await click('#productJump');
  await check("previewFrame.src.endsWith('#product') && compareFrame.src.endsWith('#patterns')");
  await click('#btnFloatingToc');
  await click('[data-section-id="cards"]');
  await check("previewFrame.src.endsWith('#cards') && compareFrame.src.endsWith('#example')");
  await input('.pane-label select', 'brands:airbnb');
  await input('[aria-label="右侧设计"]', 'brands:apple');
  await check("previewFrame.src.endsWith('#stays') && compareFrame.src.endsWith('#experience')");
  await click('#productJump');
  await check("previewFrame.src.endsWith('#booking') && compareFrame.src.endsWith('#model')");
  await input('.pane-label select', 'brands:stripe');
  await input('[aria-label="右侧设计"]', 'brands:linear');
  await click('#btnThemeDark');
  await check(
    "previewFrame.src.endsWith('stripe-dark.html#product') && compareFrame.src.endsWith('dark.html#example')",
  );
  await click('#btnViewportMobile');
  await wait('previewFrame.clientWidth === 390 && compareFrame.clientWidth === 390');
  await click('#btnViewportDesktop');
  await click('#btnThemeLight');
  await input('[aria-label="右侧设计"]', 'styles:neo-brutalist');
  for (const [mode, name] of [
    ['admin', '管理后台'],
    ['shop', '商城首页'],
    ['monitor', '监控面板'],
  ]) {
    await input('#experience', mode);
    await wait(
      `document.querySelector('#sampleFrame')?.title.includes('${name}') && document.querySelector('#compareSampleFrame')?.title.includes('${name}')`,
    );
    await check('sampleFrame.srcdoc !== compareSampleFrame.srcdoc');
    await new Promise((r) => setTimeout(r, 250));
    await shot('compare-' + mode);
    await exerciseSample(client, mode);
  }
  await input('#experience', 'original');
  await click('#compare');
  await click('#immersive');
  await check("!document.querySelector('#sidebar') && !!document.querySelector('.immersive-exit')");
  await key('Escape');
  await wait("!!document.querySelector('#groupItem')");
  await click('#groupItem');
  await input('#groupDialog input', '商城项目');
  await click('#groupDialog button[type=submit]');
  await click('#btnFilterFavorites');
  await input('#favoriteGroup', '商城项目');
  await check("document.querySelector('#navList').textContent.trim() === 'Stripe'");
  await click('#btnFilterAll');
  await click('#openComposer');
  await click('#composer-layout');
  await click('[data-composer-item="styles:bento-grid"]');
  await click('#composer-copy');
  await check("document.activeElement.id==='composer-layout-scope'");
  await input('#composer-layout-scope', '商品页');
  await click('#composer-local');
  await click('[data-composer-item="brands:linear"]');
  await input('#composer-local-scope', '顶部导航的排版');
  await check("!document.querySelector('#composer-framework')");
  await click('#composer-copy');
  await check(
    "['商品页','顶部导航','组件体系遵循 $me-ui','brands/linear.app/DESIGN.md','styles/bento-grid.md','brands/stripe/DESIGN.md'].every(t=>window.copied.includes(t))",
  );
  await check(
    "!/shadcn-vue|组件体系跟随项目/.test(window.copied) && window.copied.includes('$0-plan') && window.copied.includes('另行') && window.copied.includes('落盘即停') && window.copied.includes('唯一主参考')",
  );
  await shot('composer');
  await input('#composer-mode', 'reskin');
  await input('#composer-density', 'compact');
  await click('#composer-reuse-representative');
  await click('#composer-copy');
  await check("['换肤','组件体系遵循 $me-ui','回退','紧凑','同版','另行','AGENTS.md'].every(x=>window.copied.includes(x))");
  await input('#composer-mode', 'local');
  await click('#composer-copy');
  await check(
    "window.copied.includes('组件体系遵循 $me-ui') && window.copied.includes('保持项目现有主参考') && !window.copied.includes('唯一主参考') && window.copied.includes('顶部导航')",
  );
  await click('[aria-label="关闭组合选型"]');
  await click('#btnThemeDark');
  await click('#btnViewportTablet');
  await click('#btnFloatingToc');
  await check('tocRail.getBoundingClientRect().left >= previewFrame.getBoundingClientRect().right');
  await client.send('Page.reload');
  await wait(
    "document.querySelector('#previewFrame')?.src.endsWith('stripe-dark.html#product') && previewFrame.clientWidth===768",
  );
  await check("document.querySelector('#groupItem').textContent.includes('商城项目')");
  await click('#btnFilterRecent');
  await check("document.querySelectorAll('#navList [data-key]').length >= 3");
  await run("document.querySelector('#sidebarSearch').focus()");
  const third = await run("document.querySelectorAll('#navList [data-key]')[2].dataset.key");
  await key('ArrowDown');
  await key('ArrowDown');
  assert.equal(await run('window.__WORKBENCH_TEST_HOOK__.getState().activeKey'), third);
  await click('#btnFilterAll');
  await click('[data-key="brands:stripe"] button');
  for (const width of [1024, 900, 768, 767, 390, 320]) {
    await size(width);
    await new Promise((r) => setTimeout(r, 120));
    await check(
      `[...document.querySelectorAll('.detail-header,.action-strip')].every(el=>el.scrollWidth<=el.clientWidth+1)`,
    );
    if (width < 768) await check('previewFrame.clientWidth===innerWidth');
  }
  await size(390);
  // The resize handler dismisses the temporary TOC. Wait for layout before opening it.
  await run('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))');
  await click('#btnFloatingToc');
  await wait("!!document.querySelector('[data-section-id=forms]')");
  await click('[data-section-id="forms"]');
  await check("!document.querySelector('#tocRail') && previewFrame.src.endsWith('#forms')");
  await click('#backGallery');
  await shot('gallery-mobile');
  await click('#openRecommend');
  await click('[data-recommend-example=monitor]');
  const monitorKeys = await run("[...document.querySelectorAll('[data-recommend-key]')].map(el=>el.dataset.recommendKey)");
  const catalog = JSON.parse(fs.readFileSync(new URL('../src/selection/selection.json', import.meta.url), 'utf8'));
  const monitor = rank(catalog, await run("document.querySelector('#recommend-brief').value")).candidates;
  assert.equal(monitorKeys[0], 'brands:linear');
  assert.deepEqual(monitorKeys, monitor.map(({ row }) => row.key));
  await run("document.querySelector('.recommend-candidate:last-child [data-recommend-compare]').focus()");
  await check("document.activeElement.matches('.recommend-candidate:last-child [data-recommend-compare]')");
  await check(`(() => {
    const body = document.querySelector('.recommend-body').getBoundingClientRect();
    const box = document.activeElement.getBoundingClientRect();
    return box.top >= body.top && box.bottom <= body.bottom;
  })()`);
  await click('.recommend-candidate:last-child [data-recommend-compare]');
  await check("document.querySelector('.recommend-candidate:last-child [data-recommend-compare]').checked");
  await check(
    "document.querySelector('#recommend-dialog').scrollWidth <= document.querySelector('#recommend-dialog').clientWidth+1",
  );
  await run(
    "Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('denied')}}})",
  );
  await click('#recommend-copy-review');
  await wait("!!document.querySelector('#recommend-review-prompt')");
  await check(
    "document.querySelector('#recommend-review-prompt').selectionEnd===document.querySelector('#recommend-review-prompt').value.length",
  );
  await size(1440);
  await click('[data-recommend-example=shop]');
  await check("document.querySelector('[data-recommend-key]').dataset.recommendKey==='brands:stripe'");
  await input('#recommend-brief', '双主题仪表盘布局');
  await click('#recommend-submit');
  await check(
    "document.querySelector('.recommend-message').textContent.includes('补充') && !document.querySelector('[data-recommend-key],#recommend-copy-review')",
  );
  await input('#recommend-brief', '订阅商城，不能使用渐变且要深色');
  await click('#recommend-submit');
  await check("document.querySelectorAll('[data-recommend-key]').length > 0");
  await check("!document.querySelector('[data-recommend-key=\"brands:stripe\"]')");
  const constraints = await run("[...document.querySelectorAll('.recommend-constraints li')].map(el=>el.textContent)");
  assert.ok(constraints.includes('排除渐变') && constraints.includes('深色') && !constraints.includes('排除深色'));
  await input('#recommend-brief', '订阅商城，不要 Stripe 风格');
  await click('#recommend-submit');
  await check(
    "document.querySelector('[data-recommend-key]') && !document.querySelector('[data-recommend-key=\"brands:stripe\"],[data-recommend-key=\"styles:stripe-style\"]')",
  );
  await click('[data-recommend-example=orders]');
  await check("document.querySelector('[data-recommend-key]').dataset.recommendKey==='brands:shopify'");
  await click('[data-recommend-example=monitor]');
  await run(
    "Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied=text}}})",
  );
  await click('#recommend-copy-review');
  await check(
    "['$me-ui','只读复选','不写文件','brands/linear.app/DESIGN.md','brands/mercury/DESIGN.md','服务器监控'].every(t=>window.copied.includes(t))",
  );
  const copied = await run('window.copied');
  for (const { row } of monitor) assert.ok(copied.includes(row.path), row.path);
  await shot('recommend');
  await click('[data-recommend-key="brands:linear"] [data-recommend-compare]');
  await click('[data-recommend-key="brands:posthog"] [data-recommend-compare]');
  await click('#recommend-open-compare');
  await check("previewFrame.src.includes('/linear/') && compareFrame.src.includes('/posthog/')");
  await click('#backGallery');
  await click('#openRecommend');
  await click('[data-recommend-layout]');
  await click('[data-recommend-adopt]');
  await check(
    "document.querySelector('#composer-theme').value==='dual' && document.querySelector('#composer-brief').value.includes('服务器监控')",
  );
  await input('#composer-layout-scope', '监控首页');
  await click('#composer-copy');
  await check(
    "['监控首页','dashboard-layout.md','唯一主参考','另行','双主题'].every(t=>window.copied.includes(t))",
  );
  await click('[aria-label="关闭组合选型"]');
  await input('#experience', 'admin');
  await click('#btnCopyPrompt');
  await check("document.querySelector('#composer-scene').value==='订单管理后台'");
  console.log('[PASS] Four prompt modes, recommendation, offline fallback, comparison and scoped adoption');
  console.log(
    '[PASS] Gallery, filters, comparison, samples, selection prompts, local settings and mobile navigation',
  );
}
