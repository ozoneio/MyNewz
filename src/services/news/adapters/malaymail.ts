import { fetchWithTimeout, mapCategory, parseMytDateToIso, parseRssItems } from '../http';
import { NewsArticle } from '../types';

const MALAYMAIL_FEEDS = [
  'https://www.malaymail.com/feed/rss/malaysia',
  'https://www.malaymail.com/feed/rss',
];

function extractSection(url: string): string {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean);
    // e.g. /news/malaysia/2026/12/09/...
    return parts[1] || parts[0] || '';
  } catch {
    return '';
  }
}

export async function fetchMalayMailNews(): Promise<NewsArticle[]> {
  const feeds = await Promise.all(
    MALAYMAIL_FEEDS.map(async (u) => {
      try {
        const xml = await fetchWithTimeout(u);
        return parseRssItems(xml);
      } catch {
        return [];
      }
    })
  );

  const seen = new Set<string>();
  const results: NewsArticle[] = [];

  for (const items of feeds) {
    for (const it of items) {
      const url = it.link.trim();
      const title = it.title.trim();
      if (!url || !title || seen.has(url)) continue;
      seen.add(url);

      const section = extractSection(url);
      const idSlug = url.replace(/\/$/, '').split('/').pop() || encodeURIComponent(url).slice(-20);

      results.push({
        id: `malaymail-${idSlug}`,
        sourceId: 'malaymail',
        title,
        summary: it.description && it.description !== title ? it.description : '',
        contentHtml: it.contentEncoded,
        url,
        mobileUrl: url,
        imageUrl: it.imageUrl,
        publishedAt: parseMytDateToIso(it.pubDate),
        category: mapCategory(section, title),
        rawCategory: section ? section.charAt(0).toUpperCase() + section.slice(1) : undefined,
      });
    }
  }

  return results;
}
