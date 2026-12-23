import { decodeHtmlEntities, fetchJson, fetchWithTimeout, mapCategory, parseMytDateToIso, stripHtml } from '../http';
import { NewsArticle } from '../types';

const ORIENTAL_PAGES = [
  { url: 'https://www.orientaldaily.com.my/news/nation', fallbackCat: '国内' },
  { url: 'https://www.orientaldaily.com.my/news/international', fallbackCat: '国际' },
  { url: 'https://www.orientaldaily.com.my/news/business', fallbackCat: '财经' },
];

function parseOrientalCategoryHtml(html: string, fallbackCat: string): NewsArticle[] {
  const blocks = html.split('<div class="news-item">').slice(1);
  const results: NewsArticle[] = [];

  for (const rawBlock of blocks) {
    const linkMatch = rawBlock.match(/<a[^>]+class="link"[^>]+href="([^"]+)"/i);
    if (!linkMatch) continue;
    const url = linkMatch[1].trim();
    if (!url.startsWith('http')) continue;

    const h3Match = rawBlock.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    const titleAttrMatch = rawBlock.match(/<a[^>]+class="link"[^>]+title="([^"]+)"/i);
    const title = stripHtml(h3Match?.[1] || decodeHtmlEntities(titleAttrMatch?.[1] || '')).trim();
    if (!title) continue;

    const imgMatch = rawBlock.match(/<img[^>]+src="(https?:\/\/[^"]+)"/i);
    const timeMatch = rawBlock.match(/<time[^>]+datetime="([^"]+)"/i);
    const labelMatch = rawBlock.match(/<a[^>]+class="label"[^>]*>([\s\S]*?)<\/a>/i);
    const summaryMatch = rawBlock.match(/<p[^>]*class="mb-0"[^>]*>([\s\S]*?)<\/p>/i);

    const rawCategory = stripHtml(labelMatch?.[1] || '').trim() || fallbackCat;
    const summary = stripHtml(summaryMatch?.[1] || '').trim();
    const idSlug = url.split('/').pop() || encodeURIComponent(url).slice(-20);

    results.push({
      id: `orientaldaily-${idSlug}`,
      sourceId: 'orientaldaily',
      title,
      summary,
      url,
      mobileUrl: url,
      imageUrl: imgMatch?.[1],
      publishedAt: parseMytDateToIso(timeMatch?.[1]),
      category: mapCategory(rawCategory, title),
      rawCategory,
    });
  }

  return results;
}

export async function fetchOrientalDailyNews(): Promise<NewsArticle[]> {
  const pages = await Promise.all(
    ORIENTAL_PAGES.map(async (p) => {
      try {
        const html = await fetchWithTimeout(p.url);
        return parseOrientalCategoryHtml(html, p.fallbackCat);
      } catch {
        return [];
      }
    })
  );

  const seen = new Set<string>();
  const merged: NewsArticle[] = [];
  for (const list of pages) {
    for (const art of list) {
      if (!seen.has(art.url)) {
        seen.add(art.url);
        merged.push(art);
      }
    }
  }
  return merged;
}

interface OrientalLiveResponse {
  data?: {
    id?: number;
    title?: string;
    video_url?: string;
    url?: string;
    active?: boolean;
    expiry_date?: string;
  };
}

export async function fetchOrientalLiveAlert(): Promise<{ title: string; url: string } | null> {
  try {
    const res = await fetchJson<OrientalLiveResponse>('https://www.orientaldaily.com.my/api/v1/live', 6000);
    const data = res?.data;
    if (!data?.title || data.active !== true) {
      return null;
    }
    if (data.expiry_date) {
      const exp = Date.parse(data.expiry_date);
      if (Number.isFinite(exp) && exp <= Date.now()) {
        return null;
      }
    }
    const targetUrl = data.video_url || data.url;
    if (!targetUrl || !targetUrl.startsWith('http')) {
      return null;
    }
    return {
      title: data.title.trim(),
      url: targetUrl,
    };
  } catch {
    return null;
  }
}
