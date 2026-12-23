import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchChinaPressNews } from './adapters/chinapress';
import { fetchENanyangNews } from './adapters/enanyang';
import { fetchGuangMingNews } from './adapters/guangming';
import { fetchMalayMailNews } from './adapters/malaymail';
import { fetchBeritaHarianNews, fetchHarianMetroNews, fetchNstNews } from './adapters/nstp';
import { fetchOrientalDailyNews, fetchOrientalLiveAlert } from './adapters/orientaldaily';
import { fetchSeeHuaNews } from './adapters/seehua';
import { fetchSinarHarianNews } from './adapters/sinarharian';
import { fetchSinChewHotKeywords, fetchSinChewNews } from './adapters/sinchew';
import { fetchTheEdgeNews } from './adapters/theedge';
import { fetchTheStarNews } from './adapters/thestar';
import { fetchTheSunNews } from './adapters/thesun';
import { AggregatedNewsResult, NewsArticle, NewsSourceId, SourceFetchStatus } from './types';

const CACHE_KEY = 'mynewz_news_cache_v2';

const ADAPTERS: Record<NewsSourceId, () => Promise<NewsArticle[]>> = {
  sinchew: fetchSinChewNews,
  enanyang: fetchENanyangNews,
  guangming: fetchGuangMingNews,
  orientaldaily: fetchOrientalDailyNews,
  chinapress: fetchChinaPressNews,
  seehua: fetchSeeHuaNews,
  malaymail: fetchMalayMailNews,
  nst: fetchNstNews,
  theedge: fetchTheEdgeNews,
  thesun: fetchTheSunNews,
  thestar: fetchTheStarNews,
  bharian: fetchBeritaHarianNews,
  hmetro: fetchHarianMetroNews,
  sinarharian: fetchSinarHarianNews,
};

export async function loadCachedNews(): Promise<AggregatedNewsResult | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AggregatedNewsResult;
    if (!Array.isArray(parsed.articles)) return null;
    return { ...parsed, fromCache: true };
  } catch {
    return null;
  }
}

export async function clearNewsCache(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CACHE_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function fetchAllNews(enabledSources: NewsSourceId[]): Promise<AggregatedNewsResult> {
  const now = new Date().toISOString();

  const [settled, hotKeywords, liveAlert] = await Promise.all([
    Promise.allSettled(
      enabledSources.map(async (sourceId) => {
        const articles = await ADAPTERS[sourceId]();
        return { sourceId, articles };
      })
    ),
    fetchSinChewHotKeywords(),
    fetchOrientalLiveAlert(),
  ]);

  const statuses: SourceFetchStatus[] = [];
  const merged: NewsArticle[] = [];
  const seenKeys = new Set<string>();

  settled.forEach((outcome, index) => {
    const sourceId = enabledSources[index];
    if (outcome.status === 'fulfilled') {
      const list = outcome.value.articles;
      statuses.push({
        sourceId,
        ok: true,
        count: list.length,
        fetchedAt: now,
      });
      for (const art of list) {
        const dedupeKey = `${art.sourceId}:${art.title.slice(0, 40)}`;
        if (!seenKeys.has(dedupeKey)) {
          seenKeys.add(dedupeKey);
          merged.push(art);
        }
      }
    } else {
      statuses.push({
        sourceId,
        ok: false,
        count: 0,
        error: outcome.reason instanceof Error ? outcome.reason.message : 'Fetch failed',
        fetchedAt: now,
      });
    }
  });

  merged.sort((a, b) => {
    const ta = Date.parse(a.publishedAt) || 0;
    const tb = Date.parse(b.publishedAt) || 0;
    return tb - ta;
  });

  const result: AggregatedNewsResult = {
    articles: merged,
    statuses,
    hotKeywords,
    liveAlert,
    fromCache: false,
    fetchedAt: now,
  };

  if (merged.length > 0) {
    AsyncStorage.setItem(CACHE_KEY, JSON.stringify(result)).catch(() => {});
  }

  return result;
}
