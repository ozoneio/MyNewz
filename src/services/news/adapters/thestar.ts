import { fetchWithTimeout, mapCategory, parseMytDateToIso, parseRssItems } from '../http';
import { NewsArticle } from '../types';

const THESTAR_RSS_URLS = [
  'https://www.bing.com/news/search?q=site:thestar.com.my&format=rss',
  'https://www.bing.com/news/search?q=site:thestar.com.my+malaysia&format=rss',
];

function extractCanonicalUrl(bingLink: string): string {
  try {
    const parsed = new URL(bingLink);
    const target = parsed.searchParams.get('url');
    if (target && target.startsWith('http')) {
      return target;
    }
  } catch {
    // fallback to original link
  }
  return bingLink;
}

export async function fetchTheStarNews(): Promise<NewsArticle[]> {
  const feeds = await Promise.all(
    THESTAR_RSS_URLS.map(async (u) => {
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
      const url = extractCanonicalUrl(it.link);
      if (!url.includes('thestar.com.my')) continue;
      if (seen.has(url)) continue;

      const title = it.title.trim();
      if (!title || title.startsWith('-')) continue;

      seen.add(url);
      const idSlug = url.replace(/\/$/, '').split('/').pop() || encodeURIComponent(url).slice(-20);

      results.push({
        id: `thestar-${idSlug}`,
        sourceId: 'thestar',
        title,
        summary: it.description && it.description !== title ? it.description : '',
        url,
        mobileUrl: url,
        publishedAt: parseMytDateToIso(it.pubDate),
        category: mapCategory(undefined, title),
      });
    }
  }

  return results;
}
