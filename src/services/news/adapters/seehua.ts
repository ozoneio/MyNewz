import { fetchWithTimeout, mapCategory, parseMytDateToIso, parseRssItems } from '../http';
import { NewsArticle } from '../types';

const SEEHUA_RSS_URLS = [
  'https://www.bing.com/news/search?q=site:news.seehua.com&format=rss',
  'https://www.bing.com/news/search?q=site:news.seehua.com+%E7%A0%82%E6%8B%89%E8%B6%8A&format=rss',
  'https://www.bing.com/news/search?q=site:news.seehua.com+%E6%B2%99%E5%B7%B4&format=rss',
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

export async function fetchSeeHuaNews(): Promise<NewsArticle[]> {
  const feeds = await Promise.all(
    SEEHUA_RSS_URLS.map(async (u) => {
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
      if (!url.includes('news.seehua.com')) continue;
      if (seen.has(url)) continue;

      const title = it.title.trim();
      if (!title || title.startsWith('-')) continue;

      seen.add(url);
      const idSlug = url.replace(/\/$/, '').split('/').pop() || encodeURIComponent(url).slice(-20);

      results.push({
        id: `seehua-${idSlug}`,
        sourceId: 'seehua',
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
