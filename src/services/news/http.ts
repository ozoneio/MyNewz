import { Platform } from 'react-native';
import { NewsCategory } from './types';

const DIRECT_WEB_HOSTS = new Set([
  'guangming.com.my',
  'www.nst.com.my',
  'www.bharian.com.my',
  'www.hmetro.com.my',
  'cms.thesun.my',
  'theedgemalaysia.com',
]);

function resolveUrl(url: string): string {
  if (
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    try {
      const host = new URL(url).hostname;
      if (DIRECT_WEB_HOSTS.has(host)) {
        return url;
      }
    } catch {
      // fall through to proxy
    }
    return `http://localhost:8787/proxy?url=${encodeURIComponent(url)}`;
  }
  return url;
}

export async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const headers: Record<string, string> = {
    Accept: 'application/json, application/xml, text/xml, text/html, */*',
  };
  if (Platform.OS !== 'web') {
    headers['User-Agent'] =
      'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36';
  }
  try {
    const res = await fetch(resolveUrl(url), {
      signal: controller.signal,
      headers,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchJson<T>(url: string, timeoutMs = 10000): Promise<T> {
  const text = await fetchWithTimeout(url, timeoutMs);
  return JSON.parse(text) as T;
}

const ENTITY_MAP: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
  '&hellip;': '…',
  '&mdash;': '—',
  '&ndash;': '–',
  '&lsquo;': '‘',
  '&rsquo;': '’',
  '&ldquo;': '“',
  '&rdquo;': '”',
};

export function decodeHtmlEntities(input: string): string {
  if (!input) return '';
  return input
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&(amp|lt|gt|quot|#39|apos|nbsp|hellip|mdash|ndash|lsquo|rsquo|ldquo|rdquo);/g, (m) => ENTITY_MAP[m] ?? m);
}

export function stripHtml(html: string): string {
  if (!html) return '';
  const withoutTags = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|br|li|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(withoutTags)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function parseMytDateToIso(dateStr?: string): string {
  if (!dateStr) return new Date().toISOString();
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    const iso = trimmed.replace(' ', 'T') + '+08:00';
    const ts = Date.parse(iso);
    if (!Number.isNaN(ts)) return new Date(ts).toISOString();
  }
  const ts = Date.parse(trimmed);
  if (!Number.isNaN(ts)) return new Date(ts).toISOString();
  return new Date().toISOString();
}

export interface RssItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  source: string;
  contentEncoded?: string;
  imageUrl?: string;
}

function extractTag(block: string, tag: string): string {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = block.match(re);
  if (!match) return '';
  let val = match[1].trim();
  const cdata = val.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  if (cdata) {
    val = cdata[1].trim();
  }
  return decodeHtmlEntities(val);
}

function extractRssImage(block: string, contentEncoded: string): string | undefined {
  const thumb = block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i);
  if (thumb?.[1] && thumb[1].startsWith('http')) return thumb[1];
  const media = block.match(/<media:content[^>]+url=["']([^"']+)["']/i);
  if (media?.[1] && media[1].startsWith('http')) return media[1];
  const enclosure = block.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
  if (enclosure?.[1] && enclosure[1].startsWith('http')) return enclosure[1];
  const img = contentEncoded.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
  if (img?.[1]) return img[1];
  return undefined;
}

export function parseRssItems(xml: string): RssItem[] {
  const items: RssItem[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches) {
    const title = extractTag(block, 'title');
    const link = extractTag(block, 'link');
    const pubDate = extractTag(block, 'pubDate');
    const description = stripHtml(extractTag(block, 'description'));
    const source = extractTag(block, 'source');
    const contentEncoded = extractTag(block, 'content:encoded') || undefined;
    const imageUrl = extractRssImage(block, contentEncoded ?? '');
    items.push({ title, link, pubDate, description, source, contentEncoded, imageUrl });
  }
  return items;
}

export function mapCategory(
  rawCategory?: string,
  title?: string
): Exclude<NewsCategory, 'all'> {
  const text = `${rawCategory ?? ''} ${title ?? ''}`.toLowerCase();
  if (
    /(财经|商业|股市|金融|经济|产业|马股|令吉|bisnes|ekonomi|korporat|saham|ringgit|pasaran|business|finance|market|economy|corporate|property|banking|sme)/.test(
      text
    )
  ) {
    return 'business';
  }
  if (
    /(科技|数码|ai|人工智能|手机|电脑|teknologi|digital|siber|cyber|tech|gadget|software|bots)/.test(
      text
    )
  ) {
    return 'tech';
  }
  if (
    /(体育|羽球|足球|奥运|英超|李梓嘉|sukan|bola|badminton|litar|sepang|olimpik|sports?|football|cricket|golf|hockey|esports)/.test(
      text
    )
  ) {
    return 'sports';
  }
  if (
    /(娱乐|影视|明星|音乐|电影|生活|副刊|美食|旅游|hiburan|selebriti|artis|filem|muzik|gaya hidup|santapan|showbiz|groove|flair|heal|entertainment|lifestyle|food|travel|dining)/.test(
      text
    )
  ) {
    return 'entertainment';
  }
  if (
    /(言论|社论|专栏|评论|观点|pendapat|kolumnis|rencana|opinion|editorial|columnist|letters|leaders|commentary)/.test(
      text
    )
  ) {
    return 'opinion';
  }
  if (
    /(国际|世界|中国|美国|台湾|新加坡|日本|俄乌|中东|dunia|antarabangsa|global|asean|singapore|indonesia|china|europe|middle east|world|international)/.test(
      text
    )
  ) {
    return 'world';
  }
  return 'local';
}
