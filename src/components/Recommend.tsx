import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Columns2, Copy, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { recommend, reviewPrompt } from '@/lib/recommend';
import type { UnifiedItem } from '@/types';
import './Recommend.css';

interface RecommendProps {
  items: UnifiedItem[];
  brief: string;
  setBrief: (text: string) => void;
  onPreview: (item: UnifiedItem) => void;
  onCompare: (first: UnifiedItem, second: UnifiedItem) => void;
  onAdopt: (item: UnifiedItem, layout?: UnifiedItem) => void;
  onClose: () => void;
}

const examples = [
  {
    id: 'monitor',
    label: '服务器监控',
    brief: '服务器监控后台，有节点状态列表、实时流量和延迟图表。界面紧凑，支持深浅双主题，避免大面积渐变。',
  },
  {
    id: 'shop',
    label: '订阅商城',
    brief: '面向个人用户的订阅商城，需要比较套餐、查看价格和完成支付。浅色、简洁，突出价格和购买入口。',
  },
  {
    id: 'orders',
    label: '订单后台',
    brief: '商家订单管理后台，需要高密度表格、状态筛选、批量发货和售后操作。专业、紧凑，适合长时间工作。',
  },
];

export function Recommend({ items, brief, setBrief, onPreview, onCompare, onAdopt, onClose }: RecommendProps) {
  const titleId = useId();
  const introId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);
  const promptRef = useRef<HTMLTextAreaElement>(null);
  const [submitted, setSubmitted] = useState(() => brief.trim());
  const [compareKeys, setCompareKeys] = useState<string[]>([]);
  const [layoutKeys, setLayoutKeys] = useState<string[]>([]);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const [status, setStatus] = useState('');
  const result = useMemo(() => (submitted ? recommend(items, submitted) : null), [items, submitted]);
  const isCurrent = submitted === brief.trim();
  const shown = isCurrent ? result : null;
  const candidates = shown?.candidates ?? [];
  const compared = candidates.filter(({ item }) => compareKeys.includes(item.key));
  const prompt = shown && candidates.length ? reviewPrompt(submitted, shown) : '';

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    briefRef.current?.focus();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    if (!reviewOpen) return;
    const field = promptRef.current;
    if (manualCopy) {
      field?.focus();
      field?.select();
    }
    field?.scrollIntoView({ block: 'nearest' });
  }, [manualCopy, reviewOpen]);

  function resetSelection() {
    setCompareKeys([]);
    setLayoutKeys([]);
    setReviewOpen(false);
    setManualCopy(false);
    setStatus('');
  }

  function submit(value: string) {
    if (!value.trim()) return;
    resetSelection();
    setSubmitted(value.trim());
  }

  function toggleCompare(key: string) {
    setCompareKeys((keys) =>
      keys.includes(key) ? keys.filter((value) => value !== key) : [...keys, key].slice(0, 2),
    );
  }

  async function copyReview() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus('已复制。请粘贴到 Codex 进行复选。');
    } catch {
      setReviewOpen(true);
      setManualCopy(true);
      promptRef.current?.focus();
      promptRef.current?.select();
      setStatus('剪贴板不可用，已选中指令，可手动复制。');
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="recommend"
      id="recommend-dialog"
      aria-labelledby={titleId}
      aria-describedby={introId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="recommend-shell">
        <header className="recommend-header">
          <div>
            <h2 id={titleId}>本地推荐</h2>
            <p id={introId}>按离线规则匹配设计库。复选指令可粘贴到 Codex，结合项目实际再判断。</p>
          </div>
          <Button id="recommend-close" size="icon" variant="ghost" aria-label="关闭本地推荐" onClick={onClose}>
            <X size={17} aria-hidden="true" />
          </Button>
        </header>
        <div className="recommend-body">
          <form
            className="recommend-form"
            onSubmit={(event) => {
              event.preventDefault();
              submit(brief);
            }}
          >
            <label htmlFor="recommend-brief">业务需求</label>
            <textarea
              id="recommend-brief"
              ref={briefRef}
              value={brief}
              onChange={(event) => {
                setBrief(event.target.value);
                resetSelection();
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing && (event.ctrlKey || event.metaKey)) {
                  event.preventDefault();
                  submit(brief);
                }
              }}
              placeholder="说说要做什么页面、主要任务，以及主题、密度和明确不需要的元素。"
              rows={3}
            />
            <div className="recommend-form-actions">
              <div className="recommend-examples" role="group" aria-label="打开推荐样例">
                {examples.map((example) => (
                  <Button
                    key={example.id}
                    size="sm"
                    variant="outline"
                    data-recommend-example={example.id}
                    onClick={() => {
                      setBrief(example.brief);
                      submit(example.brief);
                    }}
                  >
                    {example.label}
                  </Button>
                ))}
              </div>
              <Button id="recommend-submit" type="submit" disabled={!brief.trim()}>
                <Search size={14} aria-hidden="true" />
                查找参考
              </Button>
            </div>
          </form>
          <section className="recommend-results" aria-labelledby="recommend-results-title">
            <div className="recommend-section-title">
              <h3 id="recommend-results-title">候选参考{candidates.length ? ' · ' + candidates.length : ''}</h3>
              {candidates.length > 1 && (
                <Button
                  id="recommend-open-compare"
                  variant="outline"
                  disabled={compared.length !== 2}
                  onClick={() => {
                    if (compared.length === 2) onCompare(compared[0].item, compared[1].item);
                  }}
                >
                  <Columns2 size={14} aria-hidden="true" />
                  对比 {compared.length}/2
                </Button>
              )}
            </div>
            {shown?.constraints.length ? (
              <ul className="recommend-constraints" aria-label="匹配条件">
                {shown.constraints.map((constraint) => (
                  <li key={constraint}>{constraint}</li>
                ))}
              </ul>
            ) : null}
            <p className="recommend-message" aria-live="polite">
              {shown?.message || (isCurrent ? '' : '需求已修改，查找参考后更新候选。')}
              {!shown && isCurrent && '输入需求或选择一个示例，查看可比较的设计参考。'}
            </p>
            {candidates.length > 0 && (
              <ul className="recommend-list">
                {candidates.map(({ item, reasons, caution, layout }) => {
                  const selected = compareKeys.includes(item.key);
                  const withLayout = layoutKeys.includes(item.key);
                  return (
                    <li className="recommend-candidate" key={item.key} data-recommend-key={item.key}>
                      <div className="recommend-cover" aria-hidden="true">
                        {item.visual?.thumb ? (
                          <img src={item.visual.thumb} alt="" loading="lazy" decoding="async" />
                        ) : item.icon ? (
                          <img className="recommend-cover-icon" src={item.icon} alt="" />
                        ) : null}
                      </div>
                      <div className="recommend-info">
                        <div className="recommend-item-title">
                          <h4>{item.name}</h4>
                          <span>{item.kind === 'brand' ? '品牌' : '风格'}</span>
                        </div>
                        {reasons.length > 0 && <p className="recommend-reasons">{reasons.join(' · ')}</p>}
                        {caution && (
                          <p className="recommend-caution">
                            <span>局限</span> {caution}
                          </p>
                        )}
                        {layout && (
                          <label className="recommend-check">
                            <input
                              type="checkbox"
                              checked={withLayout}
                              data-recommend-layout=""
                              onChange={() =>
                                setLayoutKeys((keys) =>
                                  withLayout ? keys.filter((key) => key !== item.key) : [...keys, item.key],
                                )
                              }
                            />
                            一并采用布局「{layout.name}」
                          </label>
                        )}
                        <div className="recommend-item-actions">
                          <Button
                            data-recommend-preview=""
                            size="sm"
                            variant="outline"
                            onClick={() => onPreview(item)}
                          >
                            查看预览
                          </Button>
                          {candidates.length > 1 && (
                            <label className="recommend-check">
                              <input
                                type="checkbox"
                                data-recommend-compare=""
                                checked={selected}
                                disabled={!selected && compared.length >= 2}
                                aria-label={`对比 ${item.name}`}
                                onChange={() => toggleCompare(item.key)}
                              />
                              加入对比
                            </label>
                          )}
                          <Button
                            data-recommend-adopt=""
                            size="sm"
                            variant="ghost"
                            className="recommend-adopt"
                            onClick={() => onAdopt(item, withLayout ? layout : undefined)}
                          >
                            采用
                            <ArrowRight size={14} aria-hidden="true" />
                          </Button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
          {reviewOpen && prompt && (
            <div className="recommend-review">
              <label htmlFor="recommend-review-prompt">Codex 复选指令</label>
              <textarea id="recommend-review-prompt" readOnly ref={promptRef} value={prompt} rows={6} />
            </div>
          )}
        </div>
        {prompt && (
          <footer className="recommend-footer">
            <div className="recommend-footer-actions">
              <Button
                id="recommend-review-toggle"
                size="sm"
                variant="ghost"
                aria-expanded={reviewOpen}
                aria-controls="recommend-review-prompt"
                onClick={() => {
                  setManualCopy(false);
                  setReviewOpen((open) => !open);
                }}
              >
                预览指令
                <ChevronDown size={14} aria-hidden="true" />
              </Button>
              <Button id="recommend-copy-review" variant="outline" onClick={() => void copyReview()}>
                <Copy size={14} aria-hidden="true" />
                复制 Codex 复选指令
              </Button>
            </div>
            <div className="recommend-status" role="status">
              {status}
            </div>
          </footer>
        )}
      </div>
    </dialog>
  );
}
