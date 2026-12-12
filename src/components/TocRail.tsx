import { useEffect } from 'react';
import { ArrowUpToLine, ListTree, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SectionHeading } from '@/types';

interface TocRailProps {
  sections: SectionHeading[];
  activeSectionId: string;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelectSection: (id: string) => void;
}

export function TocRail({ sections, activeSectionId, open, onToggle, onClose, onSelectSection }: TocRailProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !document.querySelector('dialog[open]') &&
        !(event.target instanceof HTMLInputElement)
      ) {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (sections.length === 0) return null;

  const activeSection = sections.find((s) => s.id === activeSectionId);

  return (
    <div className="toc-position pointer-events-none absolute right-5 bottom-5 z-20 flex flex-col items-end gap-2 max-md:right-3 max-md:bottom-3">
      {open ? (
        <div
          id="tocRail"
          role="dialog"
          aria-label="页面目录"
          className="pointer-events-auto flex max-h-[55vh] w-[216px] flex-col overflow-hidden rounded-lg border border-input bg-card/95 shadow-xl"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border px-3 py-2">
            <span className="text-[11px] font-medium tracking-wide text-muted-foreground">页面目录</span>
            <button
              type="button"
              title="返回页首"
              aria-label="返回页首"
              className="ml-auto mr-2 cursor-pointer text-muted-foreground hover:text-foreground"
              onClick={() => onSelectSection('')}
            >
              <ArrowUpToLine size={14} />
            </button>
            <button
              type="button"
              aria-label="关闭目录"
              onClick={onClose}
              className="inline-flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex flex-col gap-0.5 overflow-y-auto p-1.5" aria-label="章节导航">
            {sections.map((section, index) => {
              const isActive = section.id === activeSectionId;
              const num = String(index + 1).padStart(2, '0');
              return (
                <button
                  title={section.title}
                  key={section.id}
                  type="button"
                  data-section-id={section.id}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => {
                    onSelectSection(section.id);
                  }}
                  className={cn(
                    'relative flex items-center gap-2 rounded-md py-1.5 pr-2 pl-2.5 text-left text-xs transition-colors cursor-pointer',
                    isActive
                      ? 'bg-accent font-medium text-foreground shadow-[inset_0_1px_0_var(--surface-highlight)]'
                      : 'text-card-foreground hover:bg-muted/70 hover:text-foreground',
                  )}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-primary"
                    />
                  ) : null}
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{num}</span>
                  <span className="min-w-0 truncate">{section.title}</span>
                </button>
              );
            })}
          </nav>
        </div>
      ) : null}

      {!open ? (
        <button
          id="btnFloatingToc"
          type="button"
          aria-expanded={false}
          aria-controls="tocRail"
          onClick={onToggle}
          className="pointer-events-auto inline-flex h-8 max-w-[200px] items-center gap-1.5 rounded-full border border-input bg-card/95 px-3 text-xs font-medium text-foreground shadow-lg transition-colors hover:bg-accent cursor-pointer"
        >
          <ListTree className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate">{activeSection ? activeSection.title : '目录'}</span>
        </button>
      ) : null}
    </div>
  );
}
