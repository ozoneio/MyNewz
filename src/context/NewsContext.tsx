import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { clearNewsCache, fetchAllNews, loadCachedNews } from '../services/news/aggregator';
import { ALL_SOURCE_IDS } from '../services/news/sources';
import { NewsArticle, NewsSourceId, SourceFetchStatus } from '../services/news/types';
import { ReaderFontSizeKey } from '../theme/tokens';

const BOOKMARKS_KEY = 'mynewz_bookmarks_v1';
export const ENABLED_SOURCES_KEY = 'mynewz_enabled_sources_v2';
const FONT_SIZE_KEY = 'mynewz_reader_font_v1';
export const AUTO_REFRESH_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

interface NewsContextValue {
  articles: NewsArticle[];
  statuses: SourceFetchStatus[];
  hotKeywords: string[];
  liveAlert: { title: string; url: string } | null;
  loading: boolean;
  refreshing: boolean;
  fromCache: boolean;
  lastUpdated: string | null;
  enabledSources: NewsSourceId[];
  bookmarks: NewsArticle[];
  readerFontSize: ReaderFontSizeKey;
  isBookmarked: (articleId: string) => boolean;
  toggleBookmark: (article: NewsArticle) => void;
  toggleSource: (sourceId: NewsSourceId) => void;
  setReaderFontSize: (size: ReaderFontSizeKey) => void;
  cycleReaderFontSize: () => void;
  refresh: () => Promise<void>;
  clearCache: () => Promise<void>;
}

const NewsContext = createContext<NewsContextValue | null>(null);

const FONT_CYCLE: ReaderFontSizeKey[] = ['sm', 'md', 'lg', 'xl'];

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [statuses, setStatuses] = useState<SourceFetchStatus[]>([]);
  const [hotKeywords, setHotKeywords] = useState<string[]>([]);
  const [liveAlert, setLiveAlert] = useState<{ title: string; url: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fromCache, setFromCache] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const [enabledSources, setEnabledSources] = useState<NewsSourceId[]>(ALL_SOURCE_IDS);
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>([]);
  const [readerFontSize, setReaderFontSizeState] = useState<ReaderFontSizeKey>('md');
  const lastFetchedAtRef = useRef<number>(0);
  const isFetchingRef = useRef<boolean>(false);

  const loadFeed = useCallback(async (sourcesToFetch: NewsSourceId[], isRefresh = false) => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    if (isRefresh) setRefreshing(true);
    try {
      const res = await fetchAllNews(sourcesToFetch);
      if (res.articles.length > 0 || sourcesToFetch.length === 0) {
        setArticles(res.articles);
        setFromCache(false);
      }
      setStatuses(res.statuses);
      if (res.hotKeywords.length > 0) setHotKeywords(res.hotKeywords);
      setLiveAlert(res.liveAlert ?? null);
      setLastUpdated(res.fetchedAt);
      lastFetchedAtRef.current = Date.now();
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const [savedBm, savedSrc, savedFont, cached] = await Promise.all([
        AsyncStorage.getItem(BOOKMARKS_KEY).catch(() => null),
        AsyncStorage.getItem(ENABLED_SOURCES_KEY).catch(() => null),
        AsyncStorage.getItem(FONT_SIZE_KEY).catch(() => null),
        loadCachedNews(),
      ]);

      if (!active) return;

      if (savedBm) {
        try {
          const parsed = JSON.parse(savedBm);
          if (Array.isArray(parsed)) setBookmarks(parsed);
        } catch {}
      }

      let initialSources = ALL_SOURCE_IDS;
      if (savedSrc) {
        try {
          const parsed = JSON.parse(savedSrc);
          if (Array.isArray(parsed) && parsed.length > 0) {
            initialSources = parsed.filter((id): id is NewsSourceId => ALL_SOURCE_IDS.includes(id));
            if (initialSources.length > 0) setEnabledSources(initialSources);
          }
        } catch {}
      }

      if (savedFont === 'sm' || savedFont === 'md' || savedFont === 'lg' || savedFont === 'xl') {
        setReaderFontSizeState(savedFont);
      }

      if (cached && cached.articles.length > 0) {
        setArticles(cached.articles);
        setStatuses(cached.statuses ?? []);
        setHotKeywords(cached.hotKeywords ?? []);
        setLiveAlert(cached.liveAlert ?? null);
        setFromCache(true);
        setLastUpdated(cached.fetchedAt);
        setLoading(false);
      }

      await loadFeed(initialSources, false);
    })();
    return () => {
      active = false;
    };
  }, [loadFeed]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (AppState.currentState === 'active') {
        loadFeed(enabledSources, false);
      }
    }, AUTO_REFRESH_INTERVAL_MS);

    const sub = AppState.addEventListener('change', (nextState) => {
      if (
        nextState === 'active' &&
        lastFetchedAtRef.current > 0 &&
        Date.now() - lastFetchedAtRef.current >= AUTO_REFRESH_INTERVAL_MS
      ) {
        loadFeed(enabledSources, false);
      }
    });

    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, [enabledSources, loadFeed]);

  const bookmarkIds = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);

  const isBookmarked = useCallback((articleId: string) => bookmarkIds.has(articleId), [bookmarkIds]);

  const toggleBookmark = useCallback((article: NewsArticle) => {
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.id === article.id);
      const next = exists ? prev.filter((item) => item.id !== article.id) : [article, ...prev];
      AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const toggleSource = useCallback(
    (sourceId: NewsSourceId) => {
      setEnabledSources((prev) => {
        const exists = prev.includes(sourceId);
        if (exists && prev.length === 1) {
          return prev; // keep at least 1 active source
        }
        const next = exists ? prev.filter((id) => id !== sourceId) : [...prev, sourceId];
        AsyncStorage.setItem(ENABLED_SOURCES_KEY, JSON.stringify(next)).catch(() => {});
        loadFeed(next, true);
        return next;
      });
    },
    [loadFeed]
  );

  const setReaderFontSize = useCallback((size: ReaderFontSizeKey) => {
    setReaderFontSizeState(size);
    AsyncStorage.setItem(FONT_SIZE_KEY, size).catch(() => {});
  }, []);

  const cycleReaderFontSize = useCallback(() => {
    setReaderFontSizeState((prev) => {
      const idx = FONT_CYCLE.indexOf(prev);
      const next = FONT_CYCLE[(idx + 1) % FONT_CYCLE.length];
      AsyncStorage.setItem(FONT_SIZE_KEY, next).catch(() => {});
      return next;
    });
  }, []);

  const refresh = useCallback(async () => {
    await loadFeed(enabledSources, true);
  }, [enabledSources, loadFeed]);

  const clearCache = useCallback(async () => {
    await clearNewsCache();
  }, []);

  const value = useMemo(
    () => ({
      articles,
      statuses,
      hotKeywords,
      liveAlert,
      loading,
      refreshing,
      fromCache,
      lastUpdated,
      enabledSources,
      bookmarks,
      readerFontSize,
      isBookmarked,
      toggleBookmark,
      toggleSource,
      setReaderFontSize,
      cycleReaderFontSize,
      refresh,
      clearCache,
    }),
    [
      articles,
      statuses,
      hotKeywords,
      liveAlert,
      loading,
      refreshing,
      fromCache,
      lastUpdated,
      enabledSources,
      bookmarks,
      readerFontSize,
      isBookmarked,
      toggleBookmark,
      toggleSource,
      setReaderFontSize,
      cycleReaderFontSize,
      refresh,
      clearCache,
    ]
  );

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
}

export function useNews(): NewsContextValue {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error('useNews must be used within NewsProvider');
  return ctx;
}
