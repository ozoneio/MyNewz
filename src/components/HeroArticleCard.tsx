import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useI18n } from '../i18n/I18nContext';
import { NEWS_SOURCE_MAP } from '../services/news/sources';
import { NewsArticle } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { SPACING } from '../theme/tokens';
import { SourceBadge } from './SourceBadge';
import { Card, IconButton } from './ui';

interface HeroArticleCardProps {
  article: NewsArticle;
  bookmarked: boolean;
  onPress: () => void;
  onToggleBookmark: () => void;
}

export function HeroArticleCard({
  article,
  bookmarked,
  onPress,
  onToggleBookmark,
}: HeroArticleCardProps) {
  const { palette } = useTheme();
  const { formatRelativeTime } = useI18n();
  const source = NEWS_SOURCE_MAP[article.sourceId];

  return (
    <Card noPadding onPress={onPress} style={styles.container}>
      {article.imageUrl ? (
        <View style={styles.mediaWrap}>
          <Image
            source={{ uri: article.imageUrl }}
            style={styles.image}
            contentFit="cover"
            transition={250}
          />
          <View style={styles.scrim} />
          <View style={styles.topOverlay}>
            <SourceBadge sourceId={article.sourceId} inverted />
            <IconButton
              icon={bookmarked ? 'bookmark' : 'bookmark-outline'}
              variant="overlay"
              size="sm"
              active={bookmarked}
              onPress={(e) => {
                e.stopPropagation();
                onToggleBookmark();
              }}
            />
          </View>
          <View style={styles.bottomOverlay}>
            <Text style={styles.heroTitle} numberOfLines={3}>
              {article.title}
            </Text>
            <Text style={styles.heroMeta}>
              {formatRelativeTime(article.publishedAt)}
              {article.rawCategory ? ` · ${article.rawCategory}` : ''}
            </Text>
          </View>
        </View>
      ) : (
        <View style={[styles.fallbackWrap, { borderLeftColor: source.color }]}>
          <View style={styles.topRow}>
            <SourceBadge sourceId={article.sourceId} />
            <IconButton
              icon={bookmarked ? 'bookmark' : 'bookmark-outline'}
              variant="ghost"
              size="sm"
              active={bookmarked}
              onPress={(e) => {
                e.stopPropagation();
                onToggleBookmark();
              }}
            />
          </View>
          <Text style={[styles.fallbackTitle, { color: palette.text }]} numberOfLines={3}>
            {article.title}
          </Text>
          {!!article.summary && (
            <Text style={[styles.fallbackSummary, { color: palette.textSecondary }]} numberOfLines={2}>
              {article.summary}
            </Text>
          )}
          <Text style={[styles.fallbackMeta, { color: palette.textMuted }]}>
            {formatRelativeTime(article.publishedAt)}
          </Text>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  mediaWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    maxHeight: 320,
    position: 'relative',
    backgroundColor: '#111827',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.40)',
  },
  topOverlay: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 27,
    letterSpacing: -0.2,
  },
  heroMeta: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
  fallbackWrap: {
    padding: SPACING.lg,
    borderLeftWidth: 4,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fallbackTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
  },
  fallbackSummary: {
    fontSize: 14,
    lineHeight: 20,
  },
  fallbackMeta: {
    fontSize: 12,
    marginTop: 2,
  },
});
