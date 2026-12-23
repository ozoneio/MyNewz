import { fetchJson, mapCategory, stripHtml } from '../http';
import { NewsArticle, NewsSourceId } from '../types';

interface NstpRawArticle {
  nid: string | number;
  title?: string;
  created?: number | string;
  url?: string;
  internal_url?: string;
  field_article_topic?: string;
  field_article_collection?: string;
  field_image_listing_featured_v2?: string;
  field_image_listing_featured?: string;
  field_image_listing_v2?: string;
  field_image_socialmedia?: string;
  field_image_featured_lifestyle?: string;
  field_article_lead?: string;
  body?: string;
}

function parseTopicName(raw?: string): string {
  if (!raw) return '';
  try {
    const parsed = JSON.parse(raw) as { name?: string };
    return parsed?.name?.trim() || '';
  } catch {
    return '';
  }
}

function pickImageUrl(item: NstpRawArticle): string | undefined {
  const candidates = [
    item.field_image_listing_featured_v2,
    item.field_image_listing_featured,
    item.field_image_listing_v2,
    item.field_image_socialmedia,
    item.field_image_featured_lifestyle,
  ];
  return candidates.find((u) => typeof u === 'string' && u.startsWith('http'));
}

async function fetchNstpArticles(
  sourceId: Extract<NewsSourceId, 'nst' | 'bharian' | 'hmetro'>,
  baseOrigin: string,
  urls: string[]
): Promise<NewsArticle[]> {
  const pages = await Promise.all(
    urls.map((u) => fetchJson<NstpRawArticle[]>(u).catch(() => [] as NstpRawArticle[]))
  );

  const seen = new Set<string>();
  const results: NewsArticle[] = [];

  for (const list of pages) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      const title = stripHtml(item.title ?? '').trim();
      if (!title) continue;

      const id = `${sourceId}-${item.nid}`;
      if (seen.has(id)) continue;
      seen.add(id);

      const url =
        item.url && item.url.startsWith('http')
          ? item.url
          : item.internal_url
            ? `${baseOrigin}${item.internal_url.startsWith('/') ? '' : '/'}${item.internal_url}`
            : baseOrigin;

      const createdSec = Number(item.created);
      const publishedAt =
        Number.isFinite(createdSec) && createdSec > 0
          ? new Date(createdSec * 1000).toISOString()
          : new Date().toISOString();

      const rawCategory =
        parseTopicName(item.field_article_topic) ||
        parseTopicName(item.field_article_collection);

      const contentHtml =
        typeof item.body === 'string' && item.body.trim().length > 0 ? item.body : undefined;
      const summary = stripHtml(item.field_article_lead || item.body || '').slice(0, 320);

      results.push({
        id,
        sourceId,
        title,
        summary,
        contentHtml,
        url,
        mobileUrl: url,
        imageUrl: pickImageUrl(item),
        publishedAt,
        category: mapCategory(rawCategory, title),
        rawCategory: rawCategory || undefined,
      });
    }
  }

  return results;
}

export function fetchNstNews(): Promise<NewsArticle[]> {
  return fetchNstpArticles('nst', 'https://www.nst.com.my', [
    'https://www.nst.com.my/api/articles?category=news&page_size=20',
    'https://www.nst.com.my/api/articles?category=business&page_size=10',
  ]);
}

export function fetchBeritaHarianNews(): Promise<NewsArticle[]> {
  return fetchNstpArticles('bharian', 'https://www.bharian.com.my', [
    'https://www.bharian.com.my/api/articles?category=berita&page_size=20',
    'https://www.bharian.com.my/api/articles?category=bisnes&page_size=10',
  ]);
}

export function fetchHarianMetroNews(): Promise<NewsArticle[]> {
  return fetchNstpArticles('hmetro', 'https://www.hmetro.com.my', [
    'https://www.hmetro.com.my/api/articles?category=mutakhir&page_size=20',
    'https://www.hmetro.com.my/api/articles?category=utama&page_size=10',
  ]);
}
