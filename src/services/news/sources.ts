import { NewsContentLang, NewsSourceConfig, NewsSourceId } from './types';

export const EDITION_COLORS: Record<NewsContentLang, string> = {
  zh: '#DC2626',
  en: '#2563EB',
  ms: '#059669',
};

export const NEWS_SOURCES: NewsSourceConfig[] = [
  // Chinese (中文)
  {
    id: 'sinchew',
    nameZh: '星洲日报',
    nameEn: 'Sin Chew Daily',
    shortLabel: '星洲',
    color: '#B91C1C',
    website: 'https://www.sinchew.com.my',
    feedType: 'api',
    contentLang: 'zh',
  },
  {
    id: 'enanyang',
    nameZh: '南洋商报',
    nameEn: 'eNanyang',
    shortLabel: '南洋',
    color: '#1D4ED8',
    website: 'https://www.enanyang.my',
    feedType: 'api',
    contentLang: 'zh',
  },
  {
    id: 'guangming',
    nameZh: '光明日报',
    nameEn: 'Guang Ming Daily',
    shortLabel: '光明',
    color: '#D97706',
    website: 'https://guangming.com.my',
    feedType: 'api',
    contentLang: 'zh',
  },
  {
    id: 'orientaldaily',
    nameZh: '东方日报',
    nameEn: 'Oriental Daily',
    shortLabel: '东方',
    color: '#0F766E',
    website: 'https://www.orientaldaily.com.my',
    feedType: 'api',
    contentLang: 'zh',
  },
  {
    id: 'chinapress',
    nameZh: '中国报',
    nameEn: 'China Press',
    shortLabel: '中国报',
    color: '#DC2626',
    website: 'https://www.chinapress.com.my',
    feedType: 'api',
    contentLang: 'zh',
  },
  {
    id: 'seehua',
    nameZh: '诗华日报',
    nameEn: 'See Hua Daily',
    shortLabel: '诗华',
    color: '#7C3AED',
    website: 'https://news.seehua.com',
    feedType: 'rss',
    contentLang: 'zh',
  },

  // English
  {
    id: 'malaymail',
    nameZh: '马来邮报',
    nameEn: 'Malay Mail',
    shortLabel: 'MM',
    color: '#D92D20',
    website: 'https://www.malaymail.com',
    feedType: 'rss',
    contentLang: 'en',
  },
  {
    id: 'nst',
    nameZh: '新海峡时报',
    nameEn: 'New Straits Times',
    shortLabel: 'NST',
    color: '#1E3A8A',
    website: 'https://www.nst.com.my',
    feedType: 'api',
    contentLang: 'en',
  },
  {
    id: 'theedge',
    nameZh: 'The Edge 财经',
    nameEn: 'The Edge MY',
    shortLabel: 'EDGE',
    color: '#047857',
    website: 'https://theedgemalaysia.com',
    feedType: 'api',
    contentLang: 'en',
  },
  {
    id: 'thesun',
    nameZh: '太阳报',
    nameEn: 'theSun',
    shortLabel: 'SUN',
    color: '#EA580C',
    website: 'https://thesun.my',
    feedType: 'api',
    contentLang: 'en',
  },
  {
    id: 'thestar',
    nameZh: '星报',
    nameEn: 'The Star',
    shortLabel: 'STAR',
    color: '#0369A1',
    website: 'https://www.thestar.com.my',
    feedType: 'rss',
    contentLang: 'en',
  },

  // Bahasa Melayu
  {
    id: 'bharian',
    nameZh: '每日新闻 BH',
    nameEn: 'Berita Harian',
    shortLabel: 'BH',
    color: '#0284C7',
    website: 'https://www.bharian.com.my',
    feedType: 'api',
    contentLang: 'ms',
  },
  {
    id: 'hmetro',
    nameZh: '大都会日报',
    nameEn: 'Harian Metro',
    shortLabel: 'HM',
    color: '#E11D48',
    website: 'https://www.hmetro.com.my',
    feedType: 'api',
    contentLang: 'ms',
  },
  {
    id: 'sinarharian',
    nameZh: '阳光日报',
    nameEn: 'Sinar Harian',
    shortLabel: 'SINAR',
    color: '#B45309',
    website: 'https://www.sinarharian.com.my',
    feedType: 'api',
    contentLang: 'ms',
  },
];

export const NEWS_SOURCE_MAP: Record<NewsSourceId, NewsSourceConfig> = NEWS_SOURCES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<NewsSourceId, NewsSourceConfig>
);

export const ALL_SOURCE_IDS: NewsSourceId[] = NEWS_SOURCES.map((s) => s.id);

export function getDefaultSourcesForLanguage(
  lang: 'zh' | 'en' | 'ms' | 'ta'
): NewsSourceId[] {
  const targetContentLang: NewsContentLang =
    lang === 'zh' ? 'zh' : lang === 'ms' ? 'ms' : 'en';
  return NEWS_SOURCES.filter((s) => s.contentLang === targetContentLang).map((s) => s.id);
}
