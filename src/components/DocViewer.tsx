import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

interface DocViewerProps {
  docPath: string;
  markdown: string;
}

export function DocViewer({ docPath, markdown }: DocViewerProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    setCopyStatus('');
  }, [docPath, markdown]);

  useEffect(() => {
    if (preRef.current) {
      preRef.current.replaceChildren(document.createTextNode(markdown));
    }
  }, [markdown]);

  const selectAllDocText = () => {
    const selection = window.getSelection();
    if (!selection || !preRef.current) return;
    const range = document.createRange();
    range.selectNodeContents(preRef.current);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const handleCopy = async () => {
    if (!markdown) return;
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(markdown);
      setCopyStatus('已复制全文');
    } catch {
      selectAllDocText();
      setCopyStatus('剪贴板权限受限，已选中全文，请按 Ctrl+C 手工复制');
    }
  };

  const lines = markdown ? markdown.split(/\r?\n/).length : 0;

  return (
    <div id="docView" className="h-full w-full overflow-y-auto bg-background p-6 max-md:px-3 max-md:py-4">
      <div className="mx-auto max-w-[860px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
          <div id="docMeta" className="font-mono text-xs text-card-foreground">
            {docPath} · {lines} 行 · {markdown.length} 字符
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button id="btnCopyDoc" onClick={handleCopy}>
              复制全文
            </Button>
            <span id="copyStatus" role="status" aria-live="polite" className="min-h-[18px] text-xs text-muted-foreground">
              {copyStatus}
            </span>
          </div>
        </div>
        <pre
          id="docContent"
          ref={preRef}
          tabIndex={0}
          className="m-0 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-xs leading-[1.65] whitespace-pre-wrap break-words text-card-foreground"
        />
      </div>
    </div>
  );
}
