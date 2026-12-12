import type index from './selection.json';
type Entry = (typeof index)[number];
export function rank(
  rows: Entry[],
  brief: string,
): {
  theme?: string;
  message: string;
  constraints: string[];
  candidates: Array<{ row: Entry; reasons: string[]; caution: string; layout?: Entry }>;
};
