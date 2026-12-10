export type CatalogType = 'brands' | 'styles';
export type ViewMode = 'preview' | 'doc';
export type ThemeMode = 'light' | 'dark';
export type FilterMode = 'all' | 'brand' | 'style' | 'favorites';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface SectionHeading {
  id: string;
  title: string;
}

export interface WorkbenchItem {
  id: string;
  name: string;
  group?: string;
  featured?: boolean;
  keywords?: string[];
  icon?: string;
  docPath: string;
  skillDocPath?: string;
  referenceRole?: 'primary' | 'layout';
  previewLight: string;
  previewDark: string;
  sourceUrl?: string;
  attribution?: string;
  localized?: string;
  sections?: SectionHeading[];
  markdown: string;
}

export interface UnifiedItem extends WorkbenchItem {
  kind: 'brand' | 'style';
  key: string;
}

export interface WorkbenchData {
  brands: WorkbenchItem[];
  styles: WorkbenchItem[];
}

declare global {
  interface Window {
    __WORKBENCH_DATA__?: WorkbenchData;
    __WORKBENCH_TEST_HOOK__?: {
      getState: () => Record<string, unknown>;
      simulateMissingPreview: () => void;
      simulateEmptyStyles: () => void;
    };
  }
}
