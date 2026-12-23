import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ArticleCard } from '../components/ArticleCard';
import { EmptyState, SearchField } from '../components/ui';
import { useNews } from '../context/NewsContext';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useI18n } from '../i18n/I18nContext';
import { NewsArticle } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { SPACING, TYPOGRAPHY } from '../theme/tokens';

interface SavedScreenProps {
  selectedArticleId?: string;
  onSelectArticle: (article: NewsArticle) => void;
}

export function SavedScreen({ selectedArticleId, onSelectArticle }: SavedScreenProps) {
  const { palette } = useTheme();
  const { t } = useI18n();
  const layout = useResponsiveLayout();
  const { bookmarks, isBookmarked, toggleBookmark } = useNews();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bookmarks;
    return bookmarks.filter((a) => `${a.title} ${a.summary}`.toLowerCase().includes(q));
  }, [bookmarks, query]);

  const numColumns = layout.useSplitView ? 1 : layout.gridColumns;

  return (
    <FlatList
      key={`saved-cols-${numColumns}`}
      style={{ flex: 1, backgroundColor: palette.bg }}
      data={filtered}
      numColumns={numColumns}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[TYPOGRAPHY.screenTitle, { color: palette.text }]}>
            {t.saved.title}
          </Text>
          <Text style={[TYPOGRAPHY.body, { color: palette.textMuted }]}>
            {t.saved.subtitle}
          </Text>
          {bookmarks.length > 0 && (
            <SearchField
              value={query}
              onChangeText={setQuery}
              placeholder={t.saved.searchPlaceholder}
              style={{ marginTop: SPACING.sm }}
            />
          )}
        </View>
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
      ListEmptyComponent={
        <View style={{ marginTop: SPACING.xl }}>
          <EmptyState
            icon="bookmark-outline"
            title={t.saved.emptyTitle}
            description={t.saved.emptyBody}
          />
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: SPACING.xxl,
  },
  columnWrapper: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  header: {
    padding: SPACING.lg,
    gap: 6,
  },
});
