export type NewsContentLang = 'zh' | 'en' | 'ms';

export type NewsSourceId =
  | 'sinchew'
  | 'enanyang'
  | 'guangming'
  | 'orientaldaily'
  | 'chinapress'
  | 'seehua'
  | 'malaymail'
  | 'nst'
  | 'theedge'
  | 'thesun'
  | 'thestar'
  | 'bharian'
  | 'hmetro'
  | 'sinarharian';

export type NewsCategory =
  | 'all'
  | 'local'
  | 'world'
  | 'business'
  | 'tech'
  | 'sports'
  | 'entertainment'
  | 'opinion';

export interface NewsSourceConfig {
  id: NewsSourceId;
  nameZh: string;
  nameEn: string;
  shortLabel: string;
  color: string;
  website: string;
  feedType: 'api' | 'rss';
  contentLang: NewsContentLang;
}

export interface NewsArticle {
  id: string;
  sourceId: NewsSourceId;
  title: string;
  summary: string;
  contentHtml?: string;
  url: string;
  mobileUrl?: string;
  imageUrl?: string;
  publishedAt: string;
  category: Exclude<NewsCategory, 'all'>;
  rawCategory?: string;
  viewCount?: number;
  audioUrl?: string;
}

export interface SourceFetchStatus {
  sourceId: NewsSourceId;
  ok: boolean;
  count: number;
  error?: string;
  fetchedAt: string;
}

export interface AggregatedNewsResult {
  articles: NewsArticle[];
  statuses: SourceFetchStatus[];
  hotKeywords: string[];
  liveAlert?: { title: string; url: string } | null;
  fromCache: boolean;
  fetchedAt: string;
}
