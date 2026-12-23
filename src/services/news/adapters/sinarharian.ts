import { fetchJson, mapCategory, parseMytDateToIso, stripHtml } from '../http';
import { NewsArticle } from '../types';

interface SinarCategory {
  name?: string;
}

interface SinarRawPost {
  id: string;
  title?: string;
  date?: string;
  url?: string;
  mobile_url?: string;
  thumbnail?: string;
  categories?: SinarCategory[];
  view_count?: number | string;
}

interface SinarResponse {
  data?: SinarRawPost[];
}

export async function fetchSinarHarianNews(): Promise<NewsArticle[]> {
  const res = await fetchJson<SinarResponse>('https://mapi.sinarharian.com.my/api/search/posts');
  const list = Array.isArray(res?.data) ? res.data : [];

  const seen = new Set<string>();
  const results: NewsArticle[] = [];

  for (const item of list) {
    const title = stripHtml(item.title ?? '').trim();
    if (!title) continue;

    const id = `sinarharian-${item.id}`;
    if (seen.has(id)) continue;
    seen.add(id);

    const rawCategory = (item.categories?.[0]?.name || '').replace(/_+$/, '').trim();
    const url = item.url || 'https://www.sinarharian.com.my';
    const mobileUrl = item.mobile_url || url;

    results.push({
      id,
      sourceId: 'sinarharian',
      title,
      summary: '',
      url,
      mobileUrl,
      imageUrl: item.thumbnail && item.thumbnail.startsWith('http') ? item.thumbnail : undefined,
      publishedAt: parseMytDateToIso(item.date),
      category: mapCategory(rawCategory, title),
      rawCategory: rawCategory || undefined,
      viewCount: item.view_count ? Number(item.view_count) || undefined : undefined,
    });
  }

  return results;
}
