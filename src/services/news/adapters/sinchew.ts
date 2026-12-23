import { fetchJson, mapCategory, parseMytDateToIso, stripHtml } from '../http';
import { NewsArticle } from '../types';

interface SinChewRawPost {
  ID: string | number;
  post_date?: string;
  post_title?: string;
  post_content?: string;
  guid?: string;
  mcategory_android?: string;
  subcategory_android?: string;
  cover_image?: string;
  webview_url?: string;
  short_url?: string;
  view_count?: string | number;
}

function normalizeImageUrl(raw?: string): string | undefined {
  if (!raw || raw === 'None' || raw === 'null') return undefined;
  return raw.startsWith('http') ? raw : undefined;
}

function mapSinChewPost(item: SinChewRawPost): NewsArticle | null {
  const title = stripHtml(item.post_title ?? '').trim();
  if (!title) return null;
  const rawCat = item.mcategory_android || item.subcategory_android || '';
  const summary = stripHtml(item.post_content ?? '').trim();
  const url = item.short_url || item.guid || item.webview_url || 'https://www.sinchew.com.my';
  const mobileUrl =
    item.webview_url && item.webview_url !== 'None'
      ? item.webview_url
      : `https://www.sinchew.com.my/mobile-article/?articleid=${item.ID}`;

  return {
    id: `sinchew-${item.ID}`,
    sourceId: 'sinchew',
    title,
    summary,
    url,
    mobileUrl,
    imageUrl: normalizeImageUrl(item.cover_image),
    publishedAt: parseMytDateToIso(item.post_date),
    category: mapCategory(rawCat, title),
    rawCategory: rawCat || undefined,
    viewCount: item.view_count ? Number(item.view_count) || undefined : undefined,
  };
}

export async function fetchSinChewNews(): Promise<NewsArticle[]> {
  const [headlines, topicPosts] = await Promise.all([
    fetchJson<SinChewRawPost[]>('https://www.sinchew.com.my/ajx-api/app_headline_posts/'),
    fetchJson<SinChewRawPost[]>('https://sinchew.com.my/ajx-api/app_topic_posts/').catch(() => []),
  ]);

  const seen = new Set<string>();
  const results: NewsArticle[] = [];
  for (const raw of [...(Array.isArray(headlines) ? headlines : []), ...(Array.isArray(topicPosts) ? topicPosts : [])]) {
    const mapped = mapSinChewPost(raw);
    if (mapped && !seen.has(mapped.id)) {
      seen.add(mapped.id);
      results.push(mapped);
    }
  }
  return results;
}

export async function fetchSinChewHotKeywords(): Promise<string[]> {
  try {
    const data = await fetchJson<string[]>('https://www.sinchew.com.my/ajx-api/app_hot_keywords/');
    return Array.isArray(data) ? data.filter((k) => typeof k === 'string' && k.trim().length > 0).slice(0, 12) : [];
  } catch {
    return [];
  }
}
