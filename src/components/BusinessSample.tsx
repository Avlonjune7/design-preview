import { useMemo } from 'react';
import type { ThemeMode, UnifiedItem, Visual } from '@/types';

export type SampleMode = 'shop' | 'admin' | 'monitor';

const titles: Record<SampleMode, string> = {
  shop: '商城首页样板',
  admin: '管理后台样板',
  monitor: '监控面板样板',
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char] || char);
}

function cssValue(value: string | undefined, fallback: string) {
  return value && value.trim() && !/[;{}<>]/.test(value) ? value : fallback;
}

function rgbChannels(color: string) {
  return /^#[\da-f]{6}$/i.test(color) ? color.slice(1).match(/../g)?.map((value) => parseInt(value, 16)) : undefined;
}

function artworkColors(accent: string, colors: string[]) {
  const accents = [accent];
  for (const candidate of colors) {
    const rgb = rgbChannels(candidate);
    if (!rgb || Math.max(...rgb) - Math.min(...rgb) < 52) continue;
    const distinct = accents.every((used) => {
      const base = rgbChannels(used);
      return base ? rgb.some((channel, i) => Math.abs(channel - base[i]) >= 70) : used !== candidate;
    });
    if (distinct) accents.push(candidate);
    if (accents.length === 3) break;
  }
  return accents;
}

function buildTheme(visual?: Visual) {
  const color = (value: string | undefined, fallback: string) => {
    if (!value || !CSS.supports('color', value) || /^(?:transparent|rgba\([^)]*,\s*0\s*\))$/i.test(value)) return fallback;
    return cssValue(value, fallback);
  };
  const background = color(visual?.background, '#f5f6f8');
  const foreground = color(visual?.foreground, '#171924');
  const accent = color(visual?.accent, '#5264cb');
  const surface = color(visual?.surface, 'color-mix(in srgb, var(--background) 94%, var(--ink))');
  const art = artworkColors(accent, visual?.colors || []);
  const border = visual?.border && CSS.supports('border', visual.border)
    ? cssValue(visual.border, '1px solid var(--line)')
    : `1px solid ${color(visual?.border, 'var(--line)')}`;
  return {
    '--background': background,
    '--ink': foreground,
    '--accent': accent,
    '--surface': surface,
    '--radius': cssValue(visual?.radius, '10px'),
    '--button-radius': cssValue(visual?.buttonRadius, '8px'),
    '--font': cssValue(visual?.font, 'system-ui, sans-serif'),
    '--weight': cssValue(visual?.weight, '650'),
    '--shadow': cssValue(visual?.shadow, 'none'),
    '--sample-border': border,
    '--art-1': accent,
    '--art-2': art[1] || 'color-mix(in srgb, var(--accent) 76%, var(--background))',
    '--art-3': art[2] || 'color-mix(in srgb, var(--accent) 68%, var(--ink))',
  };
}

const baseStyles = `
  *,*::before,*::after { box-sizing:border-box }
  :root {
    --line:color-mix(in srgb,var(--ink) 15%,var(--background));
    --muted:color-mix(in srgb,var(--ink) 70%,var(--background));
    --tint:color-mix(in srgb,var(--accent) 12%,var(--background));
    --on-accent:white;
    --positive:light-dark(#16624c,#83e1bf);
    --attention:light-dark(#8b4b0e,#ffcd91);
    --negative:light-dark(#992c40,#ff9fb0);
    color-scheme:light;
  }
  @supports (color:contrast-color(red)) { :root { --on-accent:contrast-color(var(--accent)) } }
  [hidden] { display:none !important }
  html { scroll-behavior:smooth }
  body { margin:0; color:var(--ink); background:var(--background); font:14px/1.5 var(--font),system-ui,sans-serif }
  h1,h2,h3,p { margin:0 }
  h1,h2,h3 { font-weight:var(--weight); line-height:1.12; overflow-wrap:anywhere }
  h1 { font-size:clamp(1.95rem,4.2vw,3.7rem); letter-spacing:-.045em }
  h2 { font-size:clamp(1.18rem,2vw,1.5rem); letter-spacing:-.02em }
  a { color:inherit }
  a:hover { text-decoration:underline }
  button,input,select { font:inherit; color:inherit }
  button, .action {
    display:inline-flex; min-height:38px; align-items:center; justify-content:center;
    gap:6px; padding:7px 13px; border:1px solid var(--line); border-radius:var(--button-radius);
    background:var(--background); cursor:pointer; font-weight:600; text-decoration:none;
  }
  :is(button,.action):hover { background:var(--tint); text-decoration:none }
  :is(button,a,input,select):focus-visible { outline:2px solid var(--accent); outline-offset:3px }
  .primary,.primary:hover { background:var(--accent); color:var(--on-accent); border-color:var(--accent) }
  .primary:hover { filter:brightness(.9) }
  .shell { max-width:1180px; margin:0 auto; padding-inline:clamp(14px,4vw,52px) }
  .top { border-bottom:1px solid var(--line); background:var(--surface) }
  .top > .shell { display:flex; min-height:63px; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding-block:9px }
  .brand { display:flex; gap:9px; align-items:center; font-size:1rem; font-weight:700 }
  .brand-mark {
    display:inline-grid; place-items:center; width:28px; height:28px; flex:none;
    background:var(--accent); color:var(--on-accent); border-radius:calc(var(--button-radius) / 2);
    font:700 15px/1 system-ui,sans-serif;
  }
  .muted { color:var(--muted) }
  .panel { border:var(--sample-border); border-radius:var(--radius); background:var(--surface); box-shadow:var(--shadow); min-width:0 }
  .lead { display:grid; gap:8px; margin:clamp(23px,4vw,44px) 0 22px }
  .section-title { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px 18px; margin-bottom:14px }
  .section-title > div > p { margin-top:6px }
  .metric { padding:clamp(12px,2.6vw,23px); min-width:0 }
  .metric > .number { display:block; margin:6px 0; font-size:clamp(1.45rem,3.5vw,2.5rem); line-height:1.18; font-weight:var(--weight); font-variant-numeric:tabular-nums; letter-spacing:-.04em }
  .metric-layout { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin-bottom:22px }
  .dash, .shop { padding-bottom:32px }
  .status { display:inline-flex; align-items:center; gap:6px; white-space:nowrap; font-size:.9rem }
  .status::before { content:''; width:7px; height:7px; border-radius:50%; background:currentColor }
  .positive { color:var(--positive) } .attention { color:var(--attention) } .negative { color:var(--negative) }
  .table-scroll { overflow-x:auto; padding-bottom:2px }
  table { width:100%; border-collapse:collapse; text-align:left; white-space:nowrap; font-variant-numeric:tabular-nums }
  caption { text-align:left; padding:10px }
  td,th { padding:12px 15px; border-top:1px solid var(--line) }
  th { color:var(--muted); font-size:.86rem; font-weight:600; background:color-mix(in srgb,var(--ink) 4%,var(--surface)) }
  td:first-child,th:first-child { padding-inline-start:clamp(12px,2.6vw,23px) }
  td:last-child,th:last-child { padding-inline-end:clamp(12px,2.6vw,23px) }
  tbody tr:hover { background:var(--tint) }
  :is(input,select) { min-height:38px; padding:6px 9px; border:1px solid var(--line); border-radius:var(--button-radius); background:var(--background); max-width:100% }
  dialog { width:min(calc(100% - 28px),425px); max-height:75vh; padding:19px; color:var(--ink); }
  dialog::backdrop { background:rgb(0 0 0 / .52) }
  .dialog-heading { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px }
  .dialog-heading button { min-height:32px; padding:5px 9px }
  .dialog-rows { padding:0; margin:0; list-style:none }
  .dialog-rows li { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid var(--line) }
  .dialog-total { margin-top:12px; font-weight:700 }
  .status-message { min-height:1.5em; margin:10px 0 0 }
  @media (max-width:500px) {
    .metric-layout { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
    .metric-layout > :first-child { grid-column:1/-1 }
    .top > .shell { min-height:54px }
    :is(td,th) { padding:9px 10px }
  }
  @media (prefers-reduced-motion:reduce) { html { scroll-behavior:auto } }
`;

const shopStyles = `
  .shop-hero {
    display:grid; grid-template-columns: minmax(0,1.12fr) minmax(0,.88fr); gap:12px;
    min-height:330px; margin:18px 0 28px; overflow:hidden;
    background:color-mix(in srgb,var(--accent) 11%,var(--surface));
  }
  .shop-copy { display:grid; align-content:center; justify-items:start; gap:16px; padding:clamp(16px,4.1vw,52px) 0 clamp(16px,4.1vw,52px) clamp(16px,4.1vw,52px) }
  .shop-copy p { max-width:30em; font-size:clamp(.98rem,1.7vw,1.15rem) }
  .shop-copy h1 { text-wrap:balance }
  .hero-art, .product-art { position:relative; display:grid; overflow:hidden; place-items:center; isolation:isolate }
  .hero-art { background:radial-gradient(ellipse at 54% 41%,color-mix(in srgb,var(--art-1) 47%,var(--background)),transparent 61%),linear-gradient(128deg,transparent,var(--tint)); min-height:290px }
  .hero-art::before {
    content:''; position:absolute; left:18%; right:10%; bottom:11%; height:27%; z-index:-1; border-radius:50%;
    background:color-mix(in srgb,var(--art-2) 57%,var(--surface)); transform:rotate(-10deg);
    box-shadow:0 12px 0 color-mix(in srgb,var(--art-2) 32%,var(--ink)), 0 26px 34px color-mix(in srgb,var(--ink) 30%,transparent);
  }
  .bag {
    --bag-tone:var(--art-1);
    position:relative; display:grid; place-items:center; aspect-ratio: .77; width:clamp(70px,26%,112px);
    padding:11% 8% 8%; border-radius:7% 7% 13% 13% / 4% 4% 7% 7%;
    background:linear-gradient(92deg,color-mix(in srgb,var(--bag-tone) 66%,#15131b), var(--bag-tone) 15%, var(--bag-tone) 82%,color-mix(in srgb,var(--bag-tone) 78%,#15131b));
    box-shadow:9px 11px 17px rgba(0,0,0,.26),inset 0 2px 1px rgba(255,255,255,.35);
  }
  .bag::before { content:''; position:absolute; top:8%; inset-inline:7%; height:3px; border-block:1px solid rgb(0 0 0 / .19) }
  .bag-label { display:grid; gap:4%; place-items:center; align-content:center; text-align:center; background:var(--background); color:var(--ink); border:1px solid rgb(0 0 0 / .12); width:100%; min-height:60%; font:700 clamp(7px,1.1vw,11px)/1.25 var(--font),system-ui,sans-serif }
  .bag-label span { font-size:.8em; font-weight:400 }
  .hero-art .bag { position:absolute; padding:5%; width:clamp(88px,33%,157px); right:19%; bottom:23%; transform:rotate(13deg) }
  .hero-art .bag:first-child { right:auto; left:20%; bottom:29%; --bag-tone:var(--art-2); transform:rotate(-14deg) }
  .product-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px }
  .product { overflow:hidden; display:flex; flex-direction:column }
  .product-art { min-height:136px; aspect-ratio:1.65; background:color-mix(in srgb,var(--product-tone) 19%,var(--background)) }
  .product-art .bag { --bag-tone:var(--product-tone); transform:rotate(-8deg); padding:5% }
  .product-body { display:grid; gap:9px; padding:12px; flex:1 }
  .product-body h3 { font-size:1.07rem }
  .product-actions { display:flex; align-items:center; justify-content:space-between; gap:7px; flex-wrap:wrap; align-self:end }
  .amount { font-weight:700; font-variant-numeric:tabular-nums }
  @media (max-width:650px) { .product-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px } }
  @media (max-width:495px) {
    .shop-hero { grid-template-columns:1fr; min-height:0; gap:0 }
    .hero-art { min-height:185px }
    .shop-copy { padding:19px 16px 5px }
    .hero-art .bag { width:88px; right:27%; padding:11px; bottom:18% }
    .hero-art .bag:first-child { left:27%; bottom:23% }
    .product-grid { grid-template-columns:1fr }
    .product { display:grid; grid-template-columns: minmax(86px,.62fr) minmax(0,1fr) }
    .product-art { aspect-ratio:auto; min-height:0 }
    .product-art .bag { min-width:55px; width:56%; max-width:82px }
  }
`;

const dashboardStyles = `
  .toolbar { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; padding:clamp(12px,2.6vw,22px) }
  .filters { display:flex; flex-wrap:wrap; gap:8px; align-items:end; min-width:0 }
  .filters label { display:grid; gap:3px; font-size:.88rem; min-width:0 }
  .filters input { width:min(190px,100%) }
  .table-scroll .text-action { min-height:29px; padding:3px 7px; border-color:transparent; background:transparent }
  .table-scroll .text-action:hover { background:var(--tint) }
  .dashboard-note { font-size:.9rem; padding:10px clamp(12px,2.6vw,22px); border-top:1px solid var(--line) }
  .monitor-grid { display:grid; grid-template-columns:minmax(0,1.7fr) minmax(0,1fr); gap:12px }
  .report { padding:clamp(12px,2.6vw,22px); min-width:0 }
  .range { display:flex; gap:5px; flex-wrap:wrap }
  .range button { min-height:32px; padding:4px 8px }
  .range [aria-pressed=true] { background:var(--tint); border-color:var(--accent) }
  .plot { display:grid; grid-template-columns:auto minmax(0,1fr); gap:8px; margin-top:16px }
  .axis { display:grid; align-content:space-between; color:var(--muted); font-size:.78rem; text-align:right; font-variant-numeric:tabular-nums }
  .plot-bars {
    display:grid; grid-template-columns:repeat(14,minmax(0,1fr)); align-items:end; gap:clamp(3px,1vw,9px);
    height:clamp(125px,20vw,206px); border-bottom:1px solid var(--line);
    background:repeating-linear-gradient(to top,transparent 0 calc(33.333% - 1px),var(--line) calc(33.333% - 1px) 33.333%);
  }
  .bar { height:var(--value); min-height:1px; border-radius:4px 4px 0 0; background:color-mix(in srgb,var(--accent) 78%,var(--ink)) }
  .bar:nth-child(-n+7) { background:color-mix(in srgb,var(--accent) 65%,var(--surface)) }
  .plot-labels { display:flex; justify-content:space-between; gap:4px; grid-column:2; color:var(--muted); font-size:.76rem }
  .service-list { list-style:none; margin:0; padding:0 }
  .service-list li { display:flex; justify-content:space-between; gap:7px; padding:11px 0; align-items:center }
  .service-list li + li { border-top:1px solid var(--line) }
  .service-list strong { font-size:.95rem }
  .service-list p { font-size:.84rem }
  @media (max-width:780px) { .monitor-grid { grid-template-columns:1fr } }
`;

function topBar(name: string, mark: string, action: string) {
  return `<header class="top"><div class="shell"><div class="brand"><span class="brand-mark" aria-hidden="true">${mark}</span>${name}</div>${action}</div></header>`;
}

function dialog(id: string, heading: string, body: string) {
  return `<dialog id="${id}" class="panel" aria-labelledby="${id}-heading"><div class="dialog-heading"><h2 id="${id}-heading">${heading}</h2><button type="button" data-close>关闭</button></div>${body}</dialog>`;
}

function metric(label: string, value: string, context: string, className = 'muted', id = '') {
  return `<article class="metric panel"><span class="muted">${label}</span><strong class="number"${id ? ` id="${id}"` : ''}>${value}</strong><span class="${className}">${context}</span></article>`;
}

const products = [
  { name: '晨光拼配', origin: '巴西 · 哥伦比亚', flavor: '太妃糖、烤榛果', price: 89 },
  { name: '耶加雪菲', origin: '埃塞俄比亚 · 水洗', flavor: '白桃、茉莉花', price: 108 },
  { name: '山谷日晒', origin: '危地马拉 · 日晒', flavor: '红莓、黑巧克力', price: 98 },
];

function productBag(name: string, origin: string) {
  return `<div class="bag"><div class="bag-label">${name}<span>${origin}</span></div></div>`;
}

function buildShop() {
  return `${topBar('山隅咖啡', '山', '<button type="button" id="view-bag" data-open="shopping-bag">购物袋 <span id="bag-count">0</span></button>')}
    <main class="shell shop">
      <section class="shop-hero panel">
        <div class="shop-copy"><h1>今天，慢慢喝杯好咖啡</h1><p class="muted">三款适合日常手冲的精品咖啡豆，每周新鲜烘焙，整豆发货。</p><a class="action primary" href="about:srcdoc#products" data-products-link>查看全部咖啡豆</a></div>
        <div class="hero-art" aria-hidden="true">${productBag('耶加雪菲', '水洗')}${productBag('晨光拼配', '中度烘焙')}</div>
      </section>
      <section id="products" aria-labelledby="products-heading" tabindex="-1">
        <div class="section-title"><h2 id="products-heading">本周咖啡豆</h2><p class="muted">亚洲地区订单满 ¥199 免运费</p></div>
        <div class="product-grid">${products.map((product, i) => `<article class="product panel" style="--product-tone:var(--art-${i + 1})">
          <div class="product-art" aria-hidden="true">${productBag(product.name, '200 g')}</div>
          <div class="product-body"><p class="muted">${product.origin}</p><h3>${product.name}</h3><p class="muted">${product.flavor} · 200 g</p><div class="product-actions"><span class="amount">¥${product.price}</span><button type="button" data-product="${i}" aria-label="加入购物袋 ${product.name}">加入购物袋</button></div></div>
        </article>`).join('')}</div>
        <p class="status-message muted" id="cart-message" role="status"></p>
      </section>
    </main>
    ${dialog('shopping-bag', '购物袋', '<p id="bag-empty" class="muted">尚未添加咖啡豆</p><ul id="bag-items" class="dialog-rows"></ul><p id="bag-total" class="dialog-total" hidden></p>')}`;
}

const orders = [
  { id: 'SO-1068', name: '陈诗雨', product: '晨光拼配 × 2', time: '10:42', state: '待发货', status: 'attention', amount: 178 },
  { id: 'SO-1067', name: '周子言', product: '耶加雪菲 × 1', time: '10:18', state: '已发货', status: 'positive', amount: 108 },
  { id: 'SO-1066', name: '林晨', product: '山谷日晒 × 1', time: '09:55', state: '待付款', status: 'negative', amount: 98 },
  { id: 'SO-1065', name: '许佳宁', product: '晨光拼配 × 3', time: '09:24', state: '已发货', status: 'positive', amount: 267 },
  { id: 'SO-1064', name: '罗铭', product: '耶加雪菲 × 2', time: '08:52', state: '待发货', status: 'attention', amount: 216 },
];

function buildAdmin() {
  return `${topBar('山隅咖啡 · 运营后台', '山', '<span class="muted">12 月 12 日</span>')}
    <main class="shell dash">
      <header class="lead"><h1>订单管理</h1><p class="muted">查看今日交易，筛选和核对待处理订单。</p></header>
      <section class="metric-layout" aria-label="订单汇总">${metric('今日订单', '24', '比昨日多 6 笔')}${metric('已付款金额', '¥3,486', '含已发货订单')}${metric('待发货', '8', '今日需要打包', 'attention')}</section>
      <section class="panel" aria-labelledby="orders-heading">
        <div class="toolbar"><h2 id="orders-heading">近期订单</h2>
          <div class="filters"><label>搜索<input type="search" id="order-search" placeholder="订单号或买家"></label><label>状态<select id="order-status"><option value="">全部状态</option><option>待发货</option><option>已发货</option><option>待付款</option></select></label></div>
        </div>
        <div class="table-scroll" tabindex="0" role="region" aria-label="近期订单表格"><table>
          <thead><tr><th scope="col">订单号</th><th scope="col">买家</th><th scope="col">金额</th><th scope="col">状态</th><th scope="col">下单时间</th></tr></thead>
          <tbody>${orders.map((order, i) => `<tr data-order="${i}"><td><button class="text-action" type="button" data-details="${i}" aria-label="查看订单 ${order.id}">${order.id}</button></td><td>${order.name}</td><td>¥${order.amount}</td><td><span class="status ${order.status}">${order.state}</span></td><td>${order.time}</td></tr>`).join('')}</tbody>
        </table></div>
        <p class="dashboard-note muted" id="orders-count" role="status">显示全部 ${orders.length} 笔订单</p>
      </section>
    </main>
    ${dialog('order-details', '订单详情', '<ul class="dialog-rows" id="order-summary"></ul>')}`;
}

const samplesByRange = {
  day: { values: [51,38,33,29,40,52,62,100,88,73,79,63,55,62], labels: ['00:00', '06:00', '12:00', '18:00', '24:00'], uptime: '99.96%', response: '186 ms', requests: '3.24 万' },
  week: { values: [42,49,56,52,45,54,60,55,63,70,51,65,63,64], labels: ['周一', '周二', '周四', '周六', '周日'], uptime: '99.91%', response: '204 ms', requests: '21.6 万' },
};

const services = [
  ['商城 API', '东京 · 128 ms', '正常', 'positive'],
  ['订单服务', '新加坡 · 176 ms', '正常', 'positive'],
  ['邮件队列', '香港 · 622 ms', '响应偏慢', 'attention'],
  ['静态资源', '东京 · 74 ms', '正常', 'positive'],
];

function buildMonitor() {
  return `${topBar('山隅咖啡 · 服务监控', '山', '<span class="status positive">3 项服务正常</span>')}
    <main class="shell dash">
      <header class="lead"><h1>服务概览</h1><p class="muted">查看商城服务的可用率、响应时间和请求量。</p></header>
      <section class="metric-layout" aria-label="关键指标">${metric('可用率', samplesByRange.day.uptime, '目标 ≥ 99.9%', 'muted', 'uptime')}${metric('平均响应', samplesByRange.day.response, '按全部请求计算', 'muted', 'response')}${metric('请求量', samplesByRange.day.requests, '覆盖 4 项服务', 'muted', 'requests')}</section>
      <div class="monitor-grid">
        <section class="report panel" aria-labelledby="latency-heading">
          <div class="section-title"><div><h2 id="latency-heading">响应时间</h2><p class="muted">每时段的平均响应耗时</p></div><div class="range" role="group" aria-label="统计周期"><button type="button" data-range="day" aria-pressed="true">近 24 小时</button><button type="button" data-range="week" aria-pressed="false">近 7 天</button></div></div>
          <div class="plot" role="img" aria-label="近 24 小时的响应时间走势" id="latency-plot">
            <div class="axis" aria-hidden="true"><span>300 ms</span><span>200</span><span>100</span><span>0</span></div>
            <div class="plot-bars" aria-hidden="true">${samplesByRange.day.values.map((value) => `<span class="bar" style="--value:${value}%"></span>`).join('')}</div>
            <div class="plot-labels" aria-hidden="true">${samplesByRange.day.labels.map((label) => `<span>${label}</span>`).join('')}</div>
          </div>
        </section>
        <section class="report panel" aria-labelledby="services-heading">
          <div class="section-title"><div><h2 id="services-heading">服务状态</h2><p class="muted">最新一轮探测结果</p></div></div>
          <ul class="service-list">${services.map(([service, location, state, status]) => `<li><div><strong>${service}</strong><p class="muted">${location}</p></div><span class="status ${status}">${state}</span></li>`).join('')}</ul>
        </section>
      </div>
    </main>`;
}

const shopScript = `
  const products = ${JSON.stringify(products)};
  const bag = new Map();
  document.querySelector('[data-products-link]').addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.getElementById('products');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  });
  function renderBag() {
    const items = document.getElementById('bag-items');
    items.replaceChildren();
    let total = 0, count = 0;
    for (const [index, quantity] of bag) {
      const product = products[index];
      const row = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = product.name + ' × ' + quantity;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '移除一件';
      remove.setAttribute('aria-label', '移除一件' + product.name);
      remove.dataset.remove = String(index);
      row.append(label, remove);
      items.append(row);
      total += product.price * quantity;
      count += quantity;
    }
    document.getElementById('bag-count').textContent = count;
    document.getElementById('bag-empty').hidden = count > 0;
    const totalField = document.getElementById('bag-total');
    totalField.hidden = !count;
    totalField.textContent = '小计 ¥' + total;
  }
  document.addEventListener('click', (event) => {
    const add = event.target.closest('[data-product]');
    if (add) {
      const index = Number(add.dataset.product);
      bag.set(index, (bag.get(index) || 0) + 1);
      renderBag();
      document.getElementById('cart-message').textContent = products[index].name + '已加入购物袋，共 ' + bag.get(index) + ' 件';
    }
    const remove = event.target.closest('[data-remove]');
    if (remove) {
      const index = Number(remove.dataset.remove);
      const quantity = bag.get(index) - 1;
      if (quantity) bag.set(index, quantity);
      else bag.delete(index);
      renderBag();
      const next = document.querySelector('[data-remove="' + index + '"]') || document.querySelector('#shopping-bag [data-close]');
      next.focus();
      document.getElementById('cart-message').textContent = '已移除一件' + products[index].name;
    }
  });
`;

const adminScript = `
  const orders = ${JSON.stringify(orders)};
  const search = document.getElementById('order-search');
  const status = document.getElementById('order-status');
  function applyFilter() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const row of document.querySelectorAll('[data-order]')) {
      const order = orders[Number(row.dataset.order)];
      row.hidden = Boolean((query && !(order.id + ' ' + order.name).toLowerCase().includes(query)) || (status.value && order.state !== status.value));
      if (!row.hidden) visible += 1;
    }
    document.getElementById('orders-count').textContent = visible ? '显示 ' + visible + ' 笔订单' : '没有匹配的订单';
  }
  search.addEventListener('input', applyFilter);
  status.addEventListener('change', applyFilter);
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-details]');
    if (!button) return;
    const order = orders[Number(button.dataset.details)];
    const summary = document.getElementById('order-summary');
    summary.replaceChildren();
    for (const [name,value] of [['订单号',order.id],['买家',order.name],['商品',order.product],['金额','¥' + order.amount],['状态',order.state]]) {
      const row = document.createElement('li');
      const label = document.createElement('span');
      const detail = document.createElement('strong');
      label.textContent = name;
      detail.textContent = value;
      row.append(label,detail);
      summary.append(row);
    }
    document.getElementById('order-details').showModal();
  });
`;

const monitorScript = `
  const ranges = ${JSON.stringify(samplesByRange)};
  const buttons = Array.from(document.querySelectorAll('[data-range]'));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const data = ranges[button.dataset.range];
      for (const toggle of buttons) toggle.setAttribute('aria-pressed', String(toggle === button));
      for (const metric of ['uptime','response','requests']) document.getElementById(metric).textContent = data[metric];
      document.getElementById('latency-plot').setAttribute('aria-label', button.textContent + '的响应时间走势');
      document.querySelectorAll('.bar').forEach((bar,index) => bar.style.setProperty('--value', data.values[index] + '%'));
      document.querySelectorAll('.plot-labels span').forEach((label,index) => { label.textContent = data.labels[index]; });
    });
  }
`;

const themeAndDialogScript = `
  const root = document.documentElement;
  const sample = document.createElement('canvas').getContext('2d');
  function contrast(cssColor) {
    sample.fillStyle = cssColor.trim();
    sample.fillRect(0, 0, 1, 1);
    const channels = Array.from(sample.getImageData(0, 0, 1, 1).data).slice(0, 3).map((component) => {
      const value = component / 255;
      return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    sample.clearRect(0, 0, 1, 1);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  if (sample) {
    const accent = contrast(getComputedStyle(root).getPropertyValue('--accent'));
    root.style.setProperty('--on-accent', accent > 0.179 ? 'black' : 'white');
    const background = contrast(getComputedStyle(root).getPropertyValue('--background'));
    root.style.colorScheme = background < 0.18 ? 'dark' : 'light';
  }
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-close], [data-open]');
    if (button?.hasAttribute('data-close')) button.closest('dialog')?.close();
    if (button?.dataset.open) document.getElementById(button.dataset.open)?.showModal();
  });
`;

const samples = {
  shop: { page: buildShop(), styles: shopStyles, script: shopScript },
  admin: { page: buildAdmin(), styles: dashboardStyles, script: adminScript },
  monitor: { page: buildMonitor(), styles: dashboardStyles, script: monitorScript },
};

export function BusinessSample({ item, theme, mode, right = false }: { item: UnifiedItem; theme: ThemeMode; mode: SampleMode; right?: boolean }) {
  const source = useMemo(() => {
    const visual = theme === 'dark' ? item.darkVisual || item.visual : item.visual;
    const variables = Object.entries(buildTheme(visual)).map(([key, value]) => `${key}:${value}`).join(';');
    const sample = samples[mode];
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'"><title>${escapeHtml(titles[mode])}</title><style>:root{${variables}}${baseStyles}${sample.styles}</style></head><body>${sample.page}<script>${themeAndDialogScript}${sample.script}</script></body></html>`;
  }, [item, theme, mode]);

  return <iframe id={right ? 'compareSampleFrame' : 'sampleFrame'} className="block h-full w-full border-0 bg-background" title={`${item.name} · ${titles[mode]}`} sandbox="allow-scripts" srcDoc={source} />;
}
