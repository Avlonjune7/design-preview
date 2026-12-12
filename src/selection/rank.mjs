// Shared by the offline workbench and the me-ui command line. No network or project reads.
const scenes = {
  监控: /监控|拨测|节点|告警|延迟|运维|探针|observability|monitor/i,
  管理后台: /后台|管理面板|控制台|管理系统|admin/i,
  商城: /商城|商店|电商|购物|网店|商品|订阅|shop|套餐|支付/i,
  数据分析: /数据分析|仪表盘|看板|数据大屏|dashboard/i,
  AI应用: /人工智能|大模型|智能体|聊天|对话|生成式|\b(?:ai|llm|agent|chatbot)\b/i,
  开发工具: /开发者|开发工具|编程|代码编辑|数据库|终端|api 平台/i,
  官网: /官网|落地页|宣传页|官方网站|landing/i,
  博客: /博客|文章|长文|blog/i,
  知识库: /文档|知识库|帮助中心|笔记/i,
  产品展示: /产品展示|产品发布|产品介绍|品牌展示/,
  作品集: /作品|画廊|摄影|portfolio/i,
  金融: /金融|银行|交易|账单|财务/i,
  SaaS: /saas|软件服务/i,
};
const tasks = {
  项目: /项目管理|项目列表|项目部署|项目详情|项目切换/,
  页面: /页面编辑|页面管理|页面搭建|页面设计器/,
  价格: /价格|比价/,
  服务: /服务入口|服务列表/,
  时间: /预约时间|时间选择|日程/,
  节点列表: /节点|服务器列表|主机列表/,
  图表: /曲线|可视化|图表|折线图/,
  流量: /流量|带宽|延迟/,
  订单: /订单|发货|售后/,
  批量操作: /批量/,
  定价: /定价|价格|比价/,
  支付: /付款|支付|购买|收银/,
  对话: /对话|聊天|chatbot/i,
  智能体: /智能体|\bagent\b/i,
  模型: /模型|\bllm\b/i,
  代码: /编程|代码/,
  表格: /表格|表单列表|数据表/,
  筛选: /筛选|过滤/,
  日志: /日志|排障/,
  告警: /报警|告警|异常/,
};
const preferences = {
  紧凑: /紧凑|高密度|密集|高信息密度/,
  宽松: /宽松|留白多|大留白|低密度/,
  适中: /适中|标准密度/,
  深色: /深色|暗色|暗黑|夜间|黑色背景|\bdark\b/i,
  浅色: /浅色|亮色|明亮|白底|\blight\b/i,
  双主题: /双主题|深浅|浅深|明暗切换|双色主题/,
  极简: /简约|极简|简洁|克制|干净/,
  动效: /动画|动效|视差/,
  玻璃: /玻璃|毛玻璃/,
  渐变: /渐变|gradient/i,
  霓虹: /霓虹|荧光/,
  专业: /专业|严谨/,
  商务: /商务|企业级/,
  温暖: /温暖|暖色|温馨/,
  插画: /插画|手绘/,
};
function detect(text, words, aliases) {
  return [...new Set([...words, ...Object.keys(aliases)])].filter(
    (word) =>
      (!['服务', '时间', '项目', '页面'].includes(word) && text.includes(word.toLowerCase())) || aliases[word]?.test(text),
  );
}

// Match complete names before reading preferences, e.g. Linear 风格 vs Linear.
function extractNames(text, index, exclude = false) {
  const found = new Set();
  let rest = text;
  // Explicit keys identify one entry, even when the brand and style share a name.
  if (text.includes(':')) {
    rest = rest.replace(/\b(?:brands|styles):[a-z0-9_-]+/g, (key) => {
      const row = index.find((item) => item.key === key);
      if (!row) return key;
      found.add(row);
      return ' ';
    });
  }
  const labels = index
    .flatMap((row) => {
      const id = row.key.split(':')[1];
      return [...new Set([row.name.toLowerCase(), id, ...(id === 'x-ai' ? ['x.ai', 'xai'] : [])])].map(
        (label) => ({ row, label }),
      );
    })
    .sort((a, b) => b.label.length - a.label.length);
  for (const { row, label } of labels) {
    if (!rest.includes(label)) continue;
    const generic = ['暗黑模式', '数据密集'].includes(label);
    if (
      generic &&
      row.role !== 'layout' &&
      text.trim() !== label &&
      !['选用', '采用', '参考', '指定', '风格', '「', '“'].some((prefix) => text.includes(prefix + label))
    )
      continue;
    const re = /[a-z0-9]/.test(label)
      ? new RegExp('(?<![a-z0-9-])' + label.replaceAll('.', '\\.') + '(?![a-z0-9-])', 'g')
      : label;
    const next = rest.replaceAll(re, ' ');
    if (next !== rest) {
      found.add(row);
      if (exclude && (row.key.startsWith('brands:') || row.name.endsWith(' 风格'))) {
        const brand = row.name.replace(/ 风格$/, '');
        const peerName = brand === row.name ? brand + ' 风格' : brand;
        const peer = index.find((item) => item.name === peerName);
        if (peer) found.add(peer);
      }
      rest = next;
    }
  }
  return { found: [...found], rest };
}

export function rank(index, brief) {
  const text = brief.trim().toLowerCase();
  const constraints = [];
  const empty = (message) => ({ candidates: [], constraints, message });
  if (!text) return empty('请描述业务、主要操作和偏好。');
  const negative = [];
  const positiveText = text
    .replace(/(大面积|多余|过多|太多|复杂|明显|过强|强烈|夸张|大块)的/g, '$1')
    // Separate positive clauses first so later exclusions are still parsed.
    .replace(/(?:并且|而且|且|同时|并|也|又)\s*(?=需要|想要|要|希望|使用|采用|支持|保留|改用)/g, '，')
    .replace(/(?<=\S)\s+(?=要|需要|想要|改用)/g, '，')
    .replace(
      /(?:禁用|不允许|不要|不想要?|不使用|不需要|不希望|(?<!能)不能|不可以|禁止|严禁|避免|拒绝|排除|无需|不用|无(?=渐变|动效|动画|玻璃|霓虹)|别用|去掉|远离)([^，。；,;！!？?\n但的]+)/g,
      (_, part) => {
        negative.push(part);
        return ' ';
      },
    );
  const { found: explicit, rest: positive } = extractNames(positiveText, index);
  const { found: omitted, rest: excluded } = extractNames(negative.join(' '), index, true);
  if (explicit.some((item) => omitted.includes(item))) return empty('同一个参考同时被指定和排除，请核对名称。');
  const words = (key) => [...new Set(index.flatMap((row) => row[key]))];
  const requestedScenes = detect(positive, words('scenes'), scenes);
  const requestedTasks = detect(positive, words('strengths'), tasks);
  const traits = words('traits');
  const wanted = detect(positive, traits, preferences);
  const banned = detect(excluded, traits, preferences);
  const density = wanted.find((t) => ['适中', '宽松', '紧凑'].includes(t));
  const dual = wanted.includes('双主题') || (wanted.includes('深色') && wanted.includes('浅色'));
  if (
    (banned.includes('深色') && banned.includes('浅色')) ||
    ((banned.includes('深色') || banned.includes('浅色')) && dual) ||
    wanted.some((t) => banned.includes(t))
  )
    return empty('主题或视觉要求存在冲突，请核对必须使用和排除的条件。');
  const theme = dual ? '双主题' : wanted.find((t) => t === '浅色' || t === '深色');
  const specified = explicit.filter((row) => row.role === 'primary');
  const specifiedLayout = explicit.find((row) => row.role === 'layout');
  constraints.push(
    ...new Set([
      ...requestedScenes,
      ...requestedTasks,
      ...wanted,
      ...explicit.map((r) => r.name),
      ...banned.map((t) => '排除' + t),
      ...omitted.map((r) => '排除' + r.name),
    ]),
  );
  const preferred = wanted.filter((t) => !['适中', '宽松', '紧凑', '深色', '浅色', '双主题'].includes(t));
  // 暗黑 is also a trait, but a request for dark mode alone does not identify a use case.
  const hasStyle = preferred.some((t) => t !== '暗黑');
  if (!requestedScenes.length && !requestedTasks.length && !specified.length && !hasStyle) {
    return empty(
      specifiedLayout
        ? '该布局仅可叠加。请补充页面用途，再选择主参考。'
        : '请补充页面用途、主要操作或具体视觉风格，再选择主参考。',
    );
  }
  const fit = (matched, requested) => (requested.length ? matched.length / requested.length : 0);
  const ranked = [];
  for (const row of index) {
    if (row.role !== 'primary' || omitted.includes(row) || (specified.length && !specified.includes(row)))
      continue;
    if (theme && (dual ? row.themes.length !== 2 : !row.themes.includes(theme))) continue;
    if (
      banned.some(
        (t) =>
          row.traits.includes(t) ||
          row.strengths.includes(t) ||
          row.density === t ||
          (t === '双主题' && row.themes.length === 2) ||
          (row.themes.length === 1 && row.themes.includes(t)),
      )
    )
      continue;
    const matches = (list, values) => list.filter((t) => values.includes(t));
    const business = matches(requestedScenes, row.scenes);
    const functions = matches(requestedTasks, row.strengths);
    const style = matches(preferred, row.traits);
    const dense = row.density === density;
    if (!specified.length && requestedScenes.length && !business.length) continue;
    if (!specified.length && !requestedScenes.length && requestedTasks.length && !functions.length) continue;
    if (
      !specified.length &&
      !requestedScenes.length &&
      !requestedTasks.length &&
      preferred.length &&
      !style.length
    )
      continue;
    if (!specified.length && !requestedScenes.length && !requestedTasks.length && density && !dense) continue;
    const score =
      35 * fit(business, requestedScenes) +
      25 * fit(functions, requestedTasks) +
      15 * Number(dense) +
      15 * fit(style, preferred) +
      ({ 低: 10, 中: 5, 高: 0 }[row.effort] || 0);
    const reasons = [
      business.length && '适用场景 · ' + business.join('、'),
      '适合' + (functions.length ? functions : row.strengths.slice(0, 2)).join('、'),
      [theme, ...style, '密度' + row.density, '适配成本估计' + row.effort].filter(Boolean).join(' · '),
    ].filter(Boolean);
    const layout =
      specifiedLayout ||
      row.layouts
        .map((id) => index.find((i) => i.key === 'styles:' + id))
        .filter((i) => i && !omitted.includes(i))
        .sort((a, b) => matches(requestedScenes, b.scenes).length - matches(requestedScenes, a.scenes).length)[0];
    ranked.push({ row, score, reasons, layout, caution: row.caution });
  }
  ranked.sort((a, b) => b.score - a.score);
  if (!ranked.length) return empty('没有符合全部限制的主参考。请核对指定蓝本、主题和排除项。');
  return {
    theme: theme || (banned.includes('深色') ? '浅色' : banned.includes('浅色') ? '深色' : ''),
    constraints,
    candidates: ranked.slice(0, 3),
    message: specified.length ? '已限定指定蓝本。' : '按场景、任务和偏好排序，未识别的要求请交给 Codex 复核。',
  };
}
