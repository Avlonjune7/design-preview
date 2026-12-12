import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { indexItem, searchTerms } from '@/lib/catalog';
import {
  buildPrompt,
  promptDensities,
  promptFrameworks,
  promptModes,
  promptThemes,
  validatePrompt,
  type PromptMode,
  type PromptOptions,
  type PromptTheme,
} from '@/lib/prompts';
import type { UnifiedItem } from '@/types';
import './Composer.css';

interface ComposerProps {
  items: UnifiedItem[];
  current: UnifiedItem;
  partner?: UnifiedItem;
  initialMode?: PromptMode;
  scene?: string;
  theme?: PromptTheme;
  brief?: string;
  suggestedLayout?: UnifiedItem;
  onClose: () => void;
}

type ReferenceRole = 'primary' | 'layout' | 'local' | 'reference';
type ReferenceKeys = Record<ReferenceRole, string>;

const referenceLabels: Record<ReferenceRole, string> = {
  primary: '主参考',
  layout: '布局参考',
  local: '局部参考',
  reference: '设计参考',
};

const roleOptions = {
  primary: '搜索品牌或流派',
  layout: '搜索布局',
  local: '搜索品牌或流派',
  reference: '搜索品牌、流派或布局',
};

function referenceType(item: UnifiedItem) {
  if (item.referenceRole === 'layout') return '布局';
  return item.kind === 'brand' ? '品牌' : '流派';
}

export function Composer({
  items,
  current,
  partner,
  initialMode = 'new',
  scene: initialScene = '',
  theme: initialTheme = 'inherit',
  brief: initialBrief = '',
  suggestedLayout,
  onClose,
}: ComposerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previewRef = useRef<HTMLTextAreaElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const currentIsLayout = current.referenceRole === 'layout';
  const [mode, setMode] = useState(initialMode);
  const [keys, setKeys] = useState<ReferenceKeys>(() => ({
    primary: currentIsLayout ? '' : current.key,
    layout: currentIsLayout ? current.key : suggestedLayout?.referenceRole === 'layout' ? suggestedLayout.key : '',
    local: !currentIsLayout && initialMode === 'local' ? current.key : '',
    reference: current.key,
  }));
  const [layoutScope, setLayoutScope] = useState('');
  const [localScope, setLocalScope] = useState('');
  const [scene, setScene] = useState(initialScene);
  const [brief, setBrief] = useState(initialBrief);
  const [theme, setTheme] = useState<PromptTheme>(initialTheme);
  const [density, setDensity] = useState<PromptOptions['density']>('inherit');
  const [framework, setFramework] = useState<PromptOptions['framework']>('inherit');
  const [reuseRepresentative, setReuseRepresentative] = useState(false);
  const [editing, setEditing] = useState<ReferenceRole | null>(null);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');

  const primary = items.find((item) => item.key === keys.primary);
  const layout = items.find((item) => item.key === keys.layout);
  const local = items.find((item) => item.key === keys.local);
  const reference = items.find((item) => item.key === keys.reference);
  const options: PromptOptions = {
    mode, primary, layout, local, reference, layoutScope, localScope, theme, framework, density, scene, brief, reuseRepresentative,
  };
  const prompt = buildPrompt(options);
  const errors = validatePrompt(options);
  const canSuggestLayout = suggestedLayout?.referenceRole === 'layout' && suggestedLayout.key !== keys.layout;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    if (editing) searchRef.current?.focus();
  }, [editing]);

  const triggerId = (role: ReferenceRole) => `composer-${role}`;

  function changeMode(nextMode: PromptMode) {
    setMode(nextMode);
    setEditing(null);
    setSubmitted(false);
    setStatus('ready');
    const requested = mode === 'reference' && reference?.referenceRole !== 'layout' ? reference : primary;
    if (nextMode === 'local' && !keys.local && !keys.layout && requested) {
      setKeys((previous) => ({ ...previous, local: requested.key }));
    } else if ((nextMode === 'new' || nextMode === 'reskin') && mode === 'reference' && requested) {
      setKeys((previous) => ({
        ...previous,
        primary: requested.key,
        local: previous.local === requested.key ? '' : previous.local,
      }));
      if (keys.local === requested.key) setLocalScope('');
    } else if (nextMode !== 'local' && keys.local === keys.primary && keys.local) {
      setKeys((previous) => ({ ...previous, local: '' }));
      setLocalScope('');
    }
  }

  function updateReference(role: ReferenceRole, itemKey: string) {
    if (keys[role] !== itemKey) {
      setKeys((previous) => ({ ...previous, [role]: itemKey }));
      if (role === 'layout') setLayoutScope('');
      if (role === 'local') setLocalScope('');
      setStatus('ready');
    }
    finishPicking(role);
  }

  function finishPicking(role: ReferenceRole) {
    setEditing(null);
    dialogRef.current?.querySelector<HTMLButtonElement>(`#${triggerId(role)}`)?.focus();
  }

  async function copyPrompt() {
    setSubmitted(true);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      dialogRef.current?.querySelector<HTMLElement>(`#composer-${firstInvalid}`)?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus('copied');
    } catch {
      previewRef.current?.focus();
      previewRef.current?.select();
      setStatus('manual');
    }
  }

  function renderReference(role: ReferenceRole, selected?: UnifiedItem) {
    const expanded = editing === role;
    const removable = role === 'layout' || role === 'local';
    const optional = removable || (role === 'primary' && !!layout);
    const error = submitted && role !== 'layout' && errors[role];
    const panelId = `composer-${role}-options`;
    const terms = searchTerms(query).filter((group) => group[0]);
    const choices = expanded
      ? items.filter((item) => {
          if (role !== 'reference' && (role === 'layout' ? item.referenceRole !== 'layout' : item.referenceRole === 'layout')) return false;
          if (role === 'primary' && item.key === keys.local) return false;
          if (role === 'local' && mode !== 'local' && item.key === keys.primary) return false;
          const { text } = indexItem(item);
          return terms.every((synonyms) => synonyms.some((term) => text.includes(term)));
        })
      : [];
    const partnerIndex = partner ? choices.findIndex((item) => item.key === partner.key) : -1;
    if (partnerIndex > 0) choices.unshift(...choices.splice(partnerIndex, 1));

    return (
      <div className="composer-field">
        <div className="composer-label" id={`composer-${role}-label`}>
          {referenceLabels[role]}{optional ? <span>可选</span> : <span aria-hidden="true">*</span>}
        </div>
        <div className="composer-reference-control">
          <Button
            id={triggerId(role)}
            variant="outline"
            className="composer-reference-trigger"
            aria-labelledby={`composer-${role}-label composer-${role}-value`}
            aria-expanded={expanded}
            aria-controls={expanded ? panelId : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `composer-${role}-error` : undefined}
            onClick={() => {
              setQuery('');
              setEditing(expanded ? null : role);
            }}
          >
            <span id={`composer-${role}-value`} className={selected ? '' : 'text-muted-foreground'}>
              {selected?.name || (optional ? '未添加' : role === 'reference' ? '选择设计参考' : '选择品牌或流派')}
            </span>
            <ChevronDown size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          </Button>
          {(removable || (role === 'primary' && layout)) && selected ? (
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              aria-label={`移除${referenceLabels[role]}`}
              onClick={() => updateReference(role, '')}
            >
              <X size={15} aria-hidden="true" />
            </Button>
          ) : null}
        </div>
        {error ? (
          <p className="composer-validation" id={`composer-${role}-error`}>{error}</p>
        ) : null}
        {expanded ? (
          <div id={panelId} className="composer-reference-options">
            <div className="composer-search">
              <Search size={14} aria-hidden="true" />
              <Input
                ref={searchRef}
                id={`composer-${role}-search`}
                aria-label={roleOptions[role]}
                placeholder={roleOptions[role]}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    if (choices[0]) updateReference(role, choices[0].key);
                  }
                  if (event.key === 'ArrowDown') {
                    event.preventDefault();
                    dialogRef.current?.querySelector<HTMLButtonElement>(`#${panelId} [data-composer-item]`)?.focus();
                  }
                }}
              />
            </div>
            <div
              className="composer-results"
              role="group"
              aria-label={`${referenceLabels[role]}搜索结果`}
              onKeyDown={(event) => {
                const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button')];
                const index = buttons.indexOf(event.target as HTMLButtonElement);
                if (index < 0) return;
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  const delta = event.key === 'ArrowDown' ? 1 : -1;
                  const next = buttons[index + delta];
                  if (next) next.focus();
                  else if (delta === -1) searchRef.current?.focus();
                }
              }}
            >
              {choices.map((item, index) => (
                <Button
                  key={item.key}
                  data-composer-item={item.key}
                  variant="ghost"
                  className="composer-option"
                  tabIndex={index === 0 ? 0 : -1}
                  onClick={() => updateReference(role, item.key)}
                  aria-pressed={item.key === selected?.key}
                >
                  <span>{item.name}</span>
                  <span className="composer-option-type">{referenceType(item)}</span>
                </Button>
              ))}
              {choices.length === 0 ? <p role="status">没有匹配的参考。</p> : null}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  function renderScope(role: 'layout' | 'local') {
    const isLayout = role === 'layout';
    const value = isLayout ? layoutScope : localScope;
    const error = submitted && errors[`${role}-scope`];
    const inputId = `composer-${role}-scope`;
    return (
      <div className="composer-field composer-scope">
        <label className="composer-label" htmlFor={inputId}>
          {isLayout ? '布局应用范围' : '局部借用内容与范围'}<span aria-hidden="true">*</span>
        </label>
        <Input
          id={inputId}
          required
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          placeholder={isLayout ? '例如首页的数据概览区' : '例如定价页的卡片边框与圆角'}
          onChange={(event) => {
            if (isLayout) setLayoutScope(event.target.value);
            else setLocalScope(event.target.value);
            setStatus('ready');
          }}
        />
        {error ? (
          <p className="composer-validation" id={`${inputId}-error`}>
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  function renderChoice<T extends string>(
    name: string, label: string, value: T, choices: Record<T, string>, update: (next: T) => void
  ) {
    const inputId = `composer-${name}`;
    return (
      <div className="composer-field">
        <label className="composer-label" htmlFor={inputId}>{label}</label>
        <select
          id={inputId}
          value={value}
          onChange={(event) => {
            update(event.target.value as T);
            setStatus('ready');
          }}
        >
          {(Object.keys(choices) as T[]).map((key) => <option key={key} value={key}>{choices[key]}</option>)}
        </select>
      </div>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="composer"
      id="composer"
      aria-labelledby="composer-title"
      onKeyDown={(event) => event.stopPropagation()}
      onCancel={(event) => {
        event.preventDefault();
        if (editing) finishPicking(editing);
        else onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        noValidate
        className="composer-form"
        onSubmit={(event) => {
          event.preventDefault();
          void copyPrompt();
        }}
      >
        <header className="composer-header">
          <h2 id="composer-title">选型指令</h2>
          <Button autoFocus type="button" variant="ghost" size="icon" aria-label="关闭组合选型" onClick={onClose}>
            <X size={17} aria-hidden="true" />
          </Button>
        </header>
        <div className="composer-body">
          <div className="composer-fields">
            {renderChoice('mode', '使用方式', mode, promptModes, changeMode)}
            {mode === 'reference' ? renderReference('reference', reference) : (
              <>
                {mode !== 'local' ? renderReference('primary', primary) : null}
                {renderReference('layout', layout)}
                {canSuggestLayout ? (
                  <Button
                    id="composer-suggested-layout"
                    variant="outline"
                    size="sm"
                    className="composer-suggestion"
                    onClick={() => updateReference('layout', suggestedLayout.key)}
                  >
                    采用推荐布局 · {suggestedLayout.name}
                  </Button>
                ) : null}
                {layout ? renderScope('layout') : null}
                {renderReference('local', local)}
                {local ? renderScope('local') : null}
              </>
            )}
            <div className="composer-field">
              <label className="composer-label" htmlFor="composer-scene">使用场景</label>
              <Input
                id="composer-scene"
                value={scene}
                placeholder="例如管理后台、产品官网"
                onChange={(event) => {
                  setScene(event.target.value);
                  setStatus('ready');
                }}
              />
            </div>
            <div className="composer-settings">
              {renderChoice('theme', '主题', theme, promptThemes, setTheme)}
              {renderChoice('density', '信息密度', density, promptDensities, setDensity)}
            </div>
            {renderChoice('framework', '组件体系', framework, promptFrameworks, setFramework)}
            <div className="composer-field">
              <label className="composer-label" htmlFor="composer-brief">补充要求</label>
              <Input
                id="composer-brief"
                value={brief}
                placeholder="可选"
                onChange={(event) => {
                  setBrief(event.target.value);
                  setStatus('ready');
                }}
              />
            </div>
            {mode !== 'reference' ? (
              <label className="composer-checkbox">
                <input
                  id="composer-reuse-representative"
                  type="checkbox"
                  checked={reuseRepresentative}
                  onChange={(event) => {
                    setReuseRepresentative(event.target.checked);
                    setStatus('ready');
                  }}
                />
                复用已批准的同版代表页
              </label>
            ) : null}
          </div>
          <div className="composer-preview">
            <label className="composer-label" htmlFor="composer-preview">指令预览</label>
            <textarea
              id="composer-preview"
              ref={previewRef}
              readOnly
              value={prompt}
              placeholder="选择设计参考后生成指令"
            />
          </div>
        </div>
        <footer className="composer-footer">
          <span role="status" className="composer-status">
            {status === 'copied' ? '已复制完整指令' : status === 'manual' ? '剪贴板不可用，已选中全文，可手动复制。' : ''}
          </span>
          <Button id="composer-copy" type="submit">
            {status === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            复制完整指令
          </Button>
        </footer>
      </form>
    </dialog>
  );
}
