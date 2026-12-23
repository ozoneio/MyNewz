import { fetchJson, mapCategory, parseMytDateToIso, stripHtml } from '../http';
import { NewsArticle } from '../types';

interface GuangMingWpPost {
  id: number;
  date?: string;
  link?: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    'wp:featuredmedia'?: { source_url?: string }[];
    'wp:term'?: { name?: string }[][];
  };
}

export async function fetchGuangMingNews(): Promise<NewsArticle[]> {
  const posts = await fetchJson<GuangMingWpPost[]>(
    'https://guangming.com.my/wp-json/wp/v2/posts?per_page=20&_embed=1'
  );
  if (!Array.isArray(posts)) return [];

  const results: NewsArticle[] = [];
  for (const post of posts) {
    const title = stripHtml(post.title?.rendered ?? '').trim();
    if (!title) continue;

    const terms = post._embedded?.['wp:term']?.[0] ?? [];
    const rawCat =
      terms.find((t) => t.name && t.name !== '精选' && t.name !== '即时')?.name ||
      terms[0]?.name ||
      '';
    const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    const contentHtml = post.content?.rendered;
    const summary = stripHtml(post.excerpt?.rendered || post.content?.rendered || '').slice(0, 320);

    results.push({
      id: `guangming-${post.id}`,
      sourceId: 'guangming',
      title,
      summary,
      contentHtml,
      url: post.link || `https://guangming.com.my/?p=${post.id}`,
      mobileUrl: post.link || `https://guangming.com.my/?p=${post.id}`,
      imageUrl: imageUrl && imageUrl.startsWith('http') ? imageUrl : undefined,
      publishedAt: parseMytDateToIso(post.date),
      category: mapCategory(rawCat, title),
      rawCategory: rawCat || undefined,
    });
  }
  return results;
}
