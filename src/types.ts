export type EraId = 'china-1' | 'colorado-1' | 'egypt' | 'china-2' | 'america-2';

export type TranslationStatus = 'both' | 'book' | 'online' | 'none';

export interface BookReference {
  title: string;
  note: string;
}

export interface OnlineTranslation {
  title: string;
  source: string;
  url: string;
  translator?: string;
  kind: string;
}

export interface ArticleRecord {
  id: string;
  indexNewestFirst: number;
  url: string;
  webHeadline: string;
  printHeadline: string;
  hasPrintHeadlineDiff: boolean;
  dek: string;
  rubric: string;
  rubricNote: string | null;
  contentSource: 'magazine' | 'web';
  tocSection: string | null;
  onlineDate: string;
  onlineDateIso: string;
  onlineYear: number;
  issueDate: string | null;
  issueLink: string | null;
  issueYear: number | null;
  wordCount: number;
  readingMinutes: number | null;
  ledeImage: string | null;
  era: EraId;
  region: string;
  zhTitle: string;
  zhPrintTitle: string | null;
  zhSummary: string;
  translationStatus: TranslationStatus;
  books: BookReference[];
  onlineTranslations: OnlineTranslation[];
}

export interface EraMeta {
  id: EraId;
  label: string;
  enLabel: string;
  span: string;
  color: string;
  softBg: string;
  description: string;
}

export interface BookCatalogEntry {
  id: string;
  enTitle: string;
  enYear: number;
  enPublisher: string;
  zhSimplifiedTitle?: string;
  zhSimplifiedMeta?: string;
  zhTraditionalTitle?: string;
  zhTraditionalMeta?: string;
  censorshipUrl?: string;
  summary: string;
  linkedArticleIds: string[];
  accentColor: string;
}
