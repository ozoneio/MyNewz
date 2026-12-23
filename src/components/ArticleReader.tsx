import React, { useEffect, useState } from 'react';
import {
  Linking,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import * as WebBrowser from 'expo-web-browser';
import { Ionicons } from '@expo/vector-icons';
import { useNews } from '../context/NewsContext';
import { useI18n } from '../i18n/I18nContext';
import { stripHtml } from '../services/news/http';
import { NewsArticle } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { RADII, READER_FONT_SIZES, SPACING } from '../theme/tokens';
import { SourceBadge } from './SourceBadge';
import { Button, EmptyState, IconButton, SegmentedControl } from './ui';

interface ArticleReaderProps {
  article: NewsArticle | null;
  onBack?: () => void;
  showBackButton?: boolean;
}

type ReaderViewMode = 'article' | 'web';

export function ArticleReader({
  article,
  onBack,
  showBackButton = false,
}: ArticleReaderProps) {
  const { palette } = useTheme();
  const { t, formatRelativeTime } = useI18n();
  const { isBookmarked, toggleBookmark, readerFontSize, cycleReaderFontSize } = useNews();
  const [viewMode, setViewMode] = useState<ReaderViewMode>('article');

  useEffect(() => {
    setViewMode('article');
  }, [article?.id]);

  if (!article) {
    return (
      <View style={[styles.container, { backgroundColor: palette.bg }]}>
        <EmptyState
          icon="newspaper-outline"
          title={t.reader.selectArticleTitle}
          description={t.reader.selectArticleBody}
        />
      </View>
    );
  }

  const bookmarked = isBookmarked(article.id);
  const typography = READER_FONT_SIZES[readerFontSize];
  const targetUrl = article.mobileUrl || article.url;
  const bodyText = article.contentHtml
    ? stripHtml(article.contentHtml)
    : article.summary || '';
  const paragraphs = bodyText
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const handleOpenExternal = async () => {
    try {
      if (Platform.OS === 'web') {
        await Linking.openURL(article.url);
      } else {
        await WebBrowser.openBrowserAsync(article.url);
      }
    } catch {
      Linking.openURL(article.url).catch(() => {});
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: article.title,
        message: `${article.title}\n${article.url}`,
        url: article.url,
      });
    } catch {
      // user cancelled
    }
  };

  const renderWebView = () => {
    if (Platform.OS === 'web') {
      return (
        <View style={styles.webFallback}>
          <Ionicons name="globe-outline" size={36} color={palette.textMuted} />
          <Text style={[styles.webFallbackText, { color: palette.textSecondary }]}>
            {t.reader.webModeUnavailableOnWeb}
          </Text>
          <Button
            label={t.reader.openOriginal}
            icon="open-outline"
            variant="primary"
            onPress={handleOpenExternal}
          />
        </View>
      );
    }

    const { WebView } = require('react-native-webview');
    return (
      <WebView
        source={{ uri: targetUrl }}
        style={{ flex: 1, backgroundColor: palette.bg }}
        startInLoadingState
        allowsBackForwardNavigationGestures
      />
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: palette.bg }]}>
      <View
        style={[
          styles.topBar,
          { backgroundColor: palette.surface, borderBottomColor: palette.border },
        ]}
      >
        <View style={styles.topBarLeft}>
          {showBackButton && onBack && (
            <IconButton
              icon="chevron-back"
              variant="subtle"
              size="sm"
              onPress={onBack}
            />
          )}
          <SourceBadge sourceId={article.sourceId} />
        </View>

        <View style={styles.topBarActions}>
          <SegmentedControl<ReaderViewMode>
            options={[
              { value: 'article', label: t.reader.articleMode, icon: 'document-text-outline' },
              { value: 'web', label: t.reader.webMode, icon: 'globe-outline' },
            ]}
            value={viewMode}
            onChange={setViewMode}
            size="sm"
            compact
          />

          {viewMode === 'article' && (
            <IconButton
              label="Aa"
              variant="subtle"
              size="sm"
              onPress={cycleReaderFontSize}
            />
          )}

          <IconButton
            icon={bookmarked ? 'bookmark' : 'bookmark-outline'}
            variant="subtle"
            size="sm"
            active={bookmarked}
            onPress={() => toggleBookmark(article)}
          />

          <IconButton
            icon="share-outline"
            variant="subtle"
            size="sm"
            onPress={handleShare}
          />

          <IconButton
            icon="open-outline"
            variant="subtle"
            size="sm"
            onPress={handleOpenExternal}
          />
        </View>
      </View>

      {viewMode === 'web' ? (
        renderWebView()
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.articleColumn}>
            <View style={styles.metaRow}>
              <Text style={[styles.metaText, { color: palette.textMuted }]}>
                {formatRelativeTime(article.publishedAt)}
              </Text>
              {!!article.rawCategory && (
                <Text style={[styles.metaText, { color: palette.accent }]}>
                  · {article.rawCategory}
                </Text>
              )}
              {!!article.viewCount && (
                <Text style={[styles.metaText, { color: palette.textMuted }]}>
                  · {article.viewCount.toLocaleString()} {t.reader.views}
                </Text>
              )}
            </View>

            <Text
              style={[
                styles.headline,
                {
                  color: palette.text,
                  fontSize: typography.title,
                  lineHeight: typography.title + 9,
                },
              ]}
            >
              {article.title}
            </Text>

            {!!article.imageUrl && (
              <Image
                source={{ uri: article.imageUrl }}
                style={[styles.coverImage, { backgroundColor: palette.surfaceAlt }]}
                contentFit="cover"
                transition={250}
              />
            )}

            {paragraphs.length > 0 ? (
              <View style={styles.bodyWrap}>
                {paragraphs.map((para, idx) => (
                  <Text
                    key={idx}
                    style={[
                      styles.paragraph,
                      {
                        color: palette.textSecondary,
                        fontSize: typography.body,
                        lineHeight: typography.lineHeight,
                      },
                    ]}
                  >
                    {para}
                  </Text>
                ))}
              </View>
            ) : (
              <Text
                style={[
                  styles.paragraph,
                  {
                    color: palette.textMuted,
                    fontSize: typography.body,
                    lineHeight: typography.lineHeight,
                  },
                ]}
              >
                {t.reader.noSummaryFallback}
              </Text>
            )}

            <View style={[styles.ctaBox, { borderTopColor: palette.border }]}>
              {Platform.OS !== 'web' && (
                <Button
                  label={t.reader.readInApp}
                  icon="reader-outline"
                  variant="primary"
                  onPress={() => setViewMode('web')}
                />
              )}

              <Button
                label={t.reader.openOriginal}
                icon="open-outline"
                variant="secondary"
                onPress={handleOpenExternal}
              />
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderBottomWidth: 1,
    gap: 8,
    flexWrap: 'wrap',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    alignItems: 'center',
  },
  articleColumn: {
    width: '100%',
    maxWidth: 720,
    gap: SPACING.md,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '500',
  },
  headline: {
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  coverImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: RADII.media,
    marginVertical: SPACING.xs,
  },
  bodyWrap: {
    gap: SPACING.md,
    marginTop: SPACING.xs,
  },
  paragraph: {
    fontWeight: '400',
  },
  ctaBox: {
    marginTop: SPACING.lg,
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  webFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxl,
    gap: SPACING.md,
  },
  webFallbackText: {
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 21,
  },
});
