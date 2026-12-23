import { fetchJson, mapCategory, parseMytDateToIso, stripHtml } from '../http';
import { NewsArticle } from '../types';

interface ENanyangRawPost {
  ID: string | number;
  post_date?: string;
  post_title?: string;
  post_content?: string;
  webview_url?: string;
  short_url?: string;
  cover_image?: string;
  audio?: string;
  view_count?: string | number;
  cat_label?: string;
}

interface ENanyangResponse<T> {
  resource?: T;
}

function cleanOptionalUrl(val?: string): string | undefined {
  if (!val || val === 'None' || val === 'null') return undefined;
  return val.startsWith('http') ? val : undefined;
}

function mapENanyangPost(item: ENanyangRawPost): NewsArticle | null {
  const title = stripHtml(item.post_title ?? '').trim();
  if (!title) return null;
  const rawCat = item.cat_label || '';
  const summary = stripHtml(item.post_content ?? '').trim();
  const url = item.short_url || item.webview_url || 'https://www.enanyang.my';
  const mobileUrl = cleanOptionalUrl(item.webview_url) || url;

  return {
    id: `enanyang-${item.ID}`,
    sourceId: 'enanyang',
    title,
    summary,
    url,
    mobileUrl,
    imageUrl: cleanOptionalUrl(item.cover_image),
    publishedAt: parseMytDateToIso(item.post_date),
    category: mapCategory(rawCat, title),
    rawCategory: rawCat || undefined,
    viewCount: item.view_count ? Number(item.view_count) || undefined : undefined,
    audioUrl: cleanOptionalUrl(item.audio),
  };
}

export async function fetchENanyangNews(): Promise<NewsArticle[]> {
  const [allRes, sliderRes] = await Promise.all([
    fetchJson<ENanyangResponse<ENanyangRawPost[]>>('https://libra.enanyang.my/mobile_api/posts/ALL').catch(() => ({ resource: [] })),
    fetchJson<ENanyangResponse<ENanyangRawPost[]>>('https://libra.enanyang.my/mobile_api/home_slider_posts').catch(() => ({ resource: [] })),
  ]);

  const combined = [
    ...(Array.isArray(sliderRes.resource) ? sliderRes.resource : []),
    ...(Array.isArray(allRes.resource) ? allRes.resource : []),
  ];

  const seen = new Set<string>();
  const results: NewsArticle[] = [];
  for (const raw of combined) {
    const mapped = mapENanyangPost(raw);
    if (mapped && !seen.has(mapped.id)) {
      seen.add(mapped.id);
      results.push(mapped);
    }
  }
  return results;
}
