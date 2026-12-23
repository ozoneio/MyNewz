import { fetchJson, mapCategory, parseMytDateToIso, stripHtml } from '../http';
import { NewsArticle } from '../types';

interface ChinaPressRawPost {
  ID: string | number;
  post_date?: string;
  post_title?: string;
  post_content?: string;
  webview_url?: string;
  short_url?: string;
  m_name?: string;
  cover_image?: string;
  view_count?: string | number;
}

interface ChinaPressResponse {
  resource?: ChinaPressRawPost[];
}

function parseBracketCategories(mName?: string): string {
  if (!mName) return '';
  const tags = Array.from(mName.matchAll(/\[([^\]]+)\]/g), (m) => m[1].trim()).filter(Boolean);
  return tags.find((t) => t !== '抢鲜' && t !== '热门') || tags[0] || '';
}

function cleanOptionalUrl(val?: string): string | undefined {
  if (!val || val === 'None' || val === 'null') return undefined;
  return val.startsWith('http') ? val : undefined;
}

function mapChinaPressPost(item: ChinaPressRawPost): NewsArticle | null {
  const title = stripHtml(item.post_title ?? '').trim();
  if (!title) return null;

  const rawCat = parseBracketCategories(item.m_name);
  const contentHtml = item.post_content && item.post_content !== 'None' ? item.post_content : undefined;
  const summary = contentHtml ? stripHtml(contentHtml).slice(0, 320) : '';
  const url = item.short_url || item.webview_url || `https://www.chinapress.com.my/?p=${item.ID}`;
  const mobileUrl =
    cleanOptionalUrl(item.webview_url) ||
    `https://www.chinapress.com.my/mobile-article/?articleid=${item.ID}`;

  return {
    id: `chinapress-${item.ID}`,
    sourceId: 'chinapress',
    title,
    summary,
    contentHtml,
    url,
    mobileUrl,
    imageUrl: cleanOptionalUrl(item.cover_image),
    publishedAt: parseMytDateToIso(item.post_date),
    category: mapCategory(rawCat, title),
    rawCategory: rawCat || undefined,
    viewCount: item.view_count ? Number(item.view_count) || undefined : undefined,
  };
}

export async function fetchChinaPressNews(): Promise<NewsArticle[]> {
  const [latestRes, sliderRes] = await Promise.all([
    fetchJson<ChinaPressResponse>(
      'https://sirius.chinapress.com.my/mobile_api/posts/vw_posts_maincat_3566832'
    ),
    fetchJson<ChinaPressResponse>(
      'https://sirius.chinapress.com.my/mobile_api/home_slider_posts'
    ).catch(() => ({ resource: [] })),
  ]);

  const combined = [
    ...(Array.isArray(sliderRes.resource) ? sliderRes.resource : []),
    ...(Array.isArray(latestRes.resource) ? latestRes.resource : []),
  ];

  const seen = new Set<string>();
  const results: NewsArticle[] = [];
  for (const raw of combined) {
    const mapped = mapChinaPressPost(raw);
    if (mapped && !seen.has(mapped.id)) {
      seen.add(mapped.id);
      results.push(mapped);
    }
  }
  return results;
}
