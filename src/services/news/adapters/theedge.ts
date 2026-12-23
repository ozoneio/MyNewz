import { fetchJson, mapCategory, stripHtml } from '../http';
import { NewsArticle } from '../types';

interface TheEdgeRawItem {
  nid: string | number;
  title?: string;
  created?: number | string;
  alias?: string;
  img?: string;
  summary?: string;
  category?: string;
}

interface TheEdgeResponse {
  results?: TheEdgeRawItem[];
}

const THEEDGE_URLS = [
  'https://theedgemalaysia.com/api/loadMoreCategories?offset=0&categories=malaysia',
  'https://theedgemalaysia.com/api/loadMoreCategories?offset=0&categories=corporate',
];

export async function fetchTheEdgeNews(): Promise<NewsArticle[]> {
  const pages = await Promise.all(
    THEEDGE_URLS.map((u) => fetchJson<TheEdgeResponse>(u).catch(() => ({ results: [] })))
  );

  const seen = new Set<string>();
  const results: NewsArticle[] = [];

  for (const page of pages) {
    const list = Array.isArray(page.results) ? page.results : [];
    for (const item of list) {
      const title = stripHtml(item.title ?? '').trim();
      if (!title) continue;

      const id = `theedge-${item.nid}`;
      if (seen.has(id)) continue;
      seen.add(id);

      const alias = (item.alias || `node/${item.nid}`).replace(/^\/+/, '');
      const url = `https://theedgemalaysia.com/${alias}`;
      const createdMs = Number(item.created);
      const publishedAt =
        Number.isFinite(createdMs) && createdMs > 0
          ? new Date(createdMs).toISOString()
          : new Date().toISOString();

      const rawCategory = (item.category || '')
        .split(',')
        .map((c) => c.trim())
        .find(Boolean);

      results.push({
        id,
        sourceId: 'theedge',
        title,
        summary: stripHtml(item.summary ?? '').slice(0, 320),
        url,
        mobileUrl: url,
        imageUrl: item.img && item.img.startsWith('http') ? item.img : undefined,
        publishedAt,
        category: mapCategory(rawCategory, title),
        rawCategory,
      });
    }
  }

  return results;
}
