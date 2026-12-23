import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { ArticleCard } from '../components/ArticleCard';
import { EditionFilter, FilterBar } from '../components/FilterBar';
import { HeroArticleCard } from '../components/HeroArticleCard';
import { Banner, EmptyState, IconButton, Pagination, SearchField, Tag } from '../components/ui';
import { useNews } from '../context/NewsContext';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useI18n } from '../i18n/I18nContext';
import { NEWS_SOURCE_MAP } from '../services/news/sources';
import { NewsArticle, NewsCategory, NewsSourceId } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { SPACING, TYPOGRAPHY } from '../theme/tokens';

interface FeedScreenProps {
  selectedSource: NewsSourceId | 'all';
  onSelectSource: (source: NewsSourceId | 'all') => void;
  selectedArticleId?: string;
  onSelectArticle: (article: NewsArticle) => void;
  onOpenSources?: () => void;
}

const PAGE_SIZE = 12;

export function FeedScreen({
  selectedSource,
  onSelectSource,
  selectedArticleId,
  onSelectArticle,
  onOpenSources,
}: FeedScreenProps) {
  const { palette } = useTheme();
  const { t, language } = useI18n();
  const layout = useResponsiveLayout();
  const {
    articles,
    statuses,
    hotKeywords,
    liveAlert,
    loading,
    refreshing,
    fromCache,
    enabledSources,
    isBookmarked,
    toggleBookmark,
    refresh,
  } = useNews();

  const [selectedEdition, setSelectedEdition] = useState<EditionFilter>('all');
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const listRef = useRef<FlatList<NewsArticle>>(null);

  useEffect(() => {
    const activeEditions = new Set(
      enabledSources.map((id) => NEWS_SOURCE_MAP[id]?.contentLang).filter(Boolean)
    );
    if (
      selectedEdition !== 'all' &&
      (activeEditions.size <= 1 || !activeEditions.has(selectedEdition))
    ) {
      setSelectedEdition('all');
    }
  }, [enabledSources, selectedEdition]);

  const handleSelectEdition = (edition: EditionFilter) => {
    setSelectedEdition(edition);
    if (
      selectedSource !== 'all' &&
      edition !== 'all' &&
      NEWS_SOURCE_MAP[selectedSource]?.contentLang !== edition
    ) {
      onSelectSource('all');
    }
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      if (selectedEdition !== 'all' && NEWS_SOURCE_MAP[art.sourceId]?.contentLang !== selectedEdition) {
        return false;
      }
      if (selectedSource !== 'all' && art.sourceId !== selectedSource) return false;
      if (selectedCategory !== 'all' && art.category !== selectedCategory) return false;
      if (q) {
        const hay = `${art.title} ${art.summary} ${art.rawCategory ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [articles, selectedEdition, selectedSource, selectedCategory, query]);

  const offlineStatuses = useMemo(
    () => statuses.filter((s) => !s.ok && enabledSources.includes(s.sourceId)),
    [statuses, enabledSources]
  );

  const offlineBannerText = useMemo(() => {
    if (offlineStatuses.length === 0) return '';
    const names = offlineStatuses
      .map((s) => {
        const src = NEWS_SOURCE_MAP[s.sourceId];
        return language === 'zh' ? src.nameZh : src.nameEn;
      })
      .join(', ');
    return t.feed.offlineSourcesBanner
      .replace('{n}', String(offlineStatuses.length))
      .replace('{names}', names);
  }, [offlineStatuses, language, t]);

  const handleOpenLiveAlert = async () => {
    if (!liveAlert?.url) return;
    try {
      if (Platform.OS === 'web') {
        await Linking.openURL(liveAlert.url);
      } else {
        await WebBrowser.openBrowserAsync(liveAlert.url);
      }
    } catch {
      Linking.openURL(liveAlert.url).catch(() => {});
    }
  };

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedEdition, selectedSource, selectedCategory, query]);

  const pageArticles = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredArticles.slice(start, start + PAGE_SIZE);
  }, [filteredArticles, safePage]);

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const showHero = safePage === 1 && pageArticles.length > 0 && !query.trim();
  const heroArticle = showHero ? pageArticles[0] : null;
  const listArticles = showHero ? pageArticles.slice(1) : pageArticles;
  const numColumns = layout.useSplitView ? 1 : layout.gridColumns;

  const todayLabel = useMemo(() => {
    const now = new Date();
    const locale =
      language === 'zh'
        ? 'zh-MY'
        : language === 'ms'
          ? 'ms-MY'
          : language === 'ta'
            ? 'ta-MY'
            : 'en-MY';
    try {
      return now.toLocaleDateString(locale, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return now.toISOString().slice(0, 10);
    }
  }, [language]);

  const renderHeader = () => (
    <View>
      <View
        style={[
          styles.mastheadPanel,
          {
            backgroundColor: palette.surface,
            borderBottomColor: palette.border,
          },
        ]}
      >
        <View style={styles.mastheadRow}>
          <View style={styles.mastheadLeft}>
            <View style={[styles.accentRule, { backgroundColor: palette.accent }]} />
            <View style={styles.mastheadTextWrap}>
              <Text style={[styles.mastheadTitle, { color: palette.text }]} numberOfLines={1}>
                {t.appName}
              </Text>
              <View style={styles.mastheadMetaRow}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: fromCache ? palette.textMuted : '#10B981' },
                  ]}
                />
                <Text style={[styles.dateText, { color: palette.textMuted }]} numberOfLines={1}>
                  {todayLabel}
                </Text>
                <Text style={[styles.metaSep, { color: palette.textMuted }]}>·</Text>
                <Text style={[styles.countMeta, { color: palette.textSecondary }]} numberOfLines={1}>
                  {t.feed.articlesCount.replace('{n}', String(filteredArticles.length))}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.mastheadActions}>
            <IconButton
              icon={searchOpen ? 'close' : 'search'}
              variant="subtle"
              size="sm"
              active={searchOpen}
              onPress={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setQuery('');
              }}
            />
            <IconButton
              icon="refresh"
              variant="subtle"
              size="sm"
              onPress={refresh}
            />
          </View>
        </View>

        {searchOpen && (
          <SearchField
            value={query}
            onChangeText={setQuery}
            placeholder={t.feed.searchPlaceholder}
            autoFocus
          />
        )}
      </View>

      {liveAlert && (
        <View style={[styles.sectionPad, { marginTop: SPACING.sm }]}>
          <Banner
            variant="live"
            badgeText={t.feed.liveAlert}
            text={liveAlert.title}
            onPress={handleOpenLiveAlert}
          />
        </View>
      )}

      <FilterBar
        selectedEdition={selectedEdition}
        onSelectEdition={handleSelectEdition}
        selectedSource={selectedSource}
        onSelectSource={onSelectSource}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        enabledSources={enabledSources}
      />

      {hotKeywords.length > 0 && !query && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingRow}
        >
          <Text style={[styles.trendingLabel, { color: palette.accent }]}>
            {t.feed.trending}:
          </Text>
          {hotKeywords.map((kw) => (
            <Tag
              key={kw}
              label={`#${kw}`}
              size="xs"
              variant="neutral"
              onPress={() => {
                setSearchOpen(true);
                setQuery(kw);
              }}
            />
          ))}
        </ScrollView>
      )}

      {offlineStatuses.length > 0 && articles.length > 0 ? (
        <View style={styles.sectionPad}>
          <Banner
            variant="info"
            icon="cloud-offline-outline"
            text={offlineBannerText}
            onPress={onOpenSources}
          />
        </View>
      ) : fromCache && articles.length > 0 ? (
        <View style={styles.sectionPad}>
          <Banner
            variant="info"
            icon="time-outline"
            text={t.feed.cachedNotice}
          />
        </View>
      ) : null}

      {heroArticle && (
        <View style={styles.heroPadding}>
          <HeroArticleCard
            article={heroArticle}
            bookmarked={isBookmarked(heroArticle.id)}
            onPress={() => onSelectArticle(heroArticle)}
            onToggleBookmark={() => toggleBookmark(heroArticle)}
          />
        </View>
      )}
    </View>
  );

  if (loading && articles.length === 0) {
    return (
      <View style={[styles.centerState, { backgroundColor: palette.bg }]}>
        <ActivityIndicator size="large" color={palette.accent} />
        <Text style={[styles.loadingText, { color: palette.textMuted }]}>
          {t.feed.loadingNews}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      ref={listRef}
      key={`cols-${numColumns}`}
      style={{ flex: 1, backgroundColor: palette.bg }}
      data={listArticles}
      numColumns={numColumns}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      contentContainerStyle={styles.listContent}
      columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refresh}
          tintColor={palette.accent}
          colors={[palette.accent]}
        />
      }
      renderItem={({ item }) => (
        <View style={numColumns > 1 ? { flex: 1 } : { paddingHorizontal: SPACING.lg }}>
          <ArticleCard
            article={item}
            selected={selectedArticleId === item.id}
            bookmarked={isBookmarked(item.id)}
            onPress={() => onSelectArticle(item)}
            onToggleBookmark={() => toggleBookmark(item)}
          />
        </View>
      )}
      ListFooterComponent={
        filteredArticles.length > 0 ? (
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            prevLabel={t.feed.prevPage}
            nextLabel={t.feed.nextPage}
            pageOfLabel={t.feed.pageOf
              .replace('{page}', String(safePage))
              .replace('{total}', String(totalPages))}
          />
        ) : undefined
      }
      ListEmptyComponent={
        filteredArticles.length === 0 ? (
          <View style={{ marginTop: SPACING.xl }}>
            <EmptyState
              icon="search-outline"
              title={t.feed.noResultsTitle}
              description={t.feed.noResultsBody}
              actionLabel={t.feed.clearFilters}
              onAction={() => {
                setSelectedEdition('all');
                onSelectSource('all');
                setSelectedCategory('all');
                setQuery('');
              }}
            />
          </View>
        ) : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  mastheadPanel: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    gap: SPACING.sm + 2,
  },
  mastheadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  mastheadLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  accentRule: {
    width: 3.5,
    height: 36,
    borderRadius: 2,
  },
  mastheadTextWrap: {
    flex: 1,
    gap: 3,
  },
  mastheadTitle: {
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  mastheadMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  metaSep: {
    fontSize: 12,
    fontWeight: '600',
  },
  countMeta: {
    fontSize: 12,
    fontWeight: '600',
  },
  mastheadActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionPad: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  trendingRow: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
    gap: 6,
    alignItems: 'center',
  },
  trendingLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginRight: 2,
  },
  heroPadding: {
    paddingHorizontal: SPACING.lg,
  },
  listContent: {
    paddingBottom: SPACING.xxl,
  },
  columnWrapper: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
