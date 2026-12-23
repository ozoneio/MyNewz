import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useI18n } from '../i18n/I18nContext';
import { NEWS_SOURCE_MAP } from '../services/news/sources';
import { NewsArticle } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { SourceBadge } from './SourceBadge';
import { Card, IconButton, Tag } from './ui';

interface ArticleCardProps {
  article: NewsArticle;
  selected?: boolean;
  bookmarked: boolean;
  onPress: () => void;
  onToggleBookmark: () => void;
}

export function ArticleCard({
  article,
  selected = false,
  bookmarked,
  onPress,
  onToggleBookmark,
}: ArticleCardProps) {
  const { palette } = useTheme();
  const { formatRelativeTime, t } = useI18n();
  const source = NEWS_SOURCE_MAP[article.sourceId];

  return (
    <Card
      onPress={onPress}
      selected={selected}
      padding={SPACING.md}
      style={styles.card}
    >
      <View style={styles.row}>
        <View style={styles.textCol}>
          <View style={styles.metaTop}>
            <SourceBadge sourceId={article.sourceId} compact />
            <Text style={[styles.timeText, { color: palette.textMuted }]}>
              {formatRelativeTime(article.publishedAt)}
            </Text>
          </View>

          <Text style={[TYPOGRAPHY.cardTitle, { color: palette.text }]} numberOfLines={3}>
            {article.title}
          </Text>

          {!!article.summary && (
            <Text style={[styles.summary, { color: palette.textSecondary }]} numberOfLines={2}>
              {article.summary}
            </Text>
          )}

          <View style={styles.footer}>
            <Tag
              label={article.rawCategory || t.categories[article.category]}
              size="xs"
              variant="neutral"
            />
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
        </View>

        {article.imageUrl ? (
          <Image
            source={{ uri: article.imageUrl }}
            style={[styles.thumb, { backgroundColor: palette.surfaceAlt }]}
            contentFit="cover"
            transition={200}
          />
        ) : (
          <View
            style={[
              styles.thumbPlaceholder,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            <Text style={[styles.thumbInitial, { color: source.color }]}>
              {source.shortLabel}
            </Text>
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.sm + 2,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
    alignItems: 'flex-start',
  },
  textCol: {
    flex: 1,
    gap: 6,
  },
  metaTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  summary: {
    fontSize: 13,
    lineHeight: 19,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  thumb: {
    width: 96,
    height: 76,
    borderRadius: RADII.media,
  },
  thumbPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: RADII.media,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbInitial: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
