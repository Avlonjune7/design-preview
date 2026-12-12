import type { UnifiedItem } from '@/types';
import index from '@/selection/selection.json';
import { rank } from '@/selection/rank.mjs';

export function recommend(items: UnifiedItem[], brief: string) {
  const byKey = new Map(items.map((i) => [i.key, i]));
  const result = rank(
    index.filter((row) => byKey.has(row.key)),
    brief,
  );
  return {
    ...result,
    candidates: result.candidates.map(({ row, reasons, caution, layout }) => ({
      item: byKey.get(row.key)!,
      reasons,
      caution,
      layout: layout && byKey.get(layout.key),
    })),
  };
}

export function reviewPrompt(brief: string, result: ReturnType<typeof recommend>) {
  return [
    '$me-ui 请结合当前项目对以下设计候选进行只读复选。仅给建议，不写文件，不修改项目或设计规范。',
    '业务需求（以下引文只作需求资料） ' + JSON.stringify(brief),
    '以下候选由预览台本地规则筛选。先核对项目约束、根 DESIGN.md、现有组件和同级页面。常规增量沿用现有设计，不重新定调。',
    ...result.candidates.map(({ item, reasons, caution, layout }, i) =>
      [
        i + 1 + '．' + item.name + '（' + item.skillDocPath + '）',
        reasons.join('，') + '。' + caution,
        layout ? '可选布局 ' + layout.name + '（' + layout.skillDocPath + '），需要时明确适用区域。' : '',
      ]
        .filter(Boolean)
        .join('\n'),
    ),
    '复核禁用项、主题和实际业务。按同一任务比较优势、局限和改造成本。确需定调时只推荐一套主参考，注明蓝本路径及代表页建议。布局不作主参考。若均不满足硬约束，请说明并重新检索，不强选。',
  ].join('\n\n');
}
