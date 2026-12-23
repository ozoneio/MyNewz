import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, IconButton, Tag, Toggle } from '../components/ui';
import { useNews } from '../context/NewsContext';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useI18n } from '../i18n/I18nContext';
import { EDITION_COLORS, NEWS_SOURCES } from '../services/news/sources';
import { NewsContentLang, NewsSourceId } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';

interface SourcesScreenProps {
  onBrowseSource: (sourceId: NewsSourceId) => void;
}

const EDITION_GROUPS: NewsContentLang[] = ['zh', 'en', 'ms'];

export function SourcesScreen({ onBrowseSource }: SourcesScreenProps) {
  const { palette } = useTheme();
  const { t, language } = useI18n();
  const layout = useResponsiveLayout();
  const { enabledSources, toggleSource, statuses, refresh } = useNews();

  const [expandedGroups, setExpandedGroups] = useState<Record<NewsContentLang, boolean>>(() => ({
    zh: NEWS_SOURCES.some((s) => s.contentLang === 'zh' && enabledSources.includes(s.id)),
    en: NEWS_SOURCES.some((s) => s.contentLang === 'en' && enabledSources.includes(s.id)),
    ms: NEWS_SOURCES.some((s) => s.contentLang === 'ms' && enabledSources.includes(s.id)),
  }));

  const toggleGroup = (lang: NewsContentLang) => {
    setExpandedGroups((prev) => ({ ...prev, [lang]: !prev[lang] }));
  };

  const statusMap = new Map(statuses.map((s) => [s.sourceId, s]));

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.bg }}
      contentContainerStyle={styles.scroll}
    >
      <View style={[styles.inner, { maxWidth: layout.contentMaxWidth }]}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={[TYPOGRAPHY.screenTitle, { color: palette.text }]}>
              {t.sources.title}
            </Text>
            <Text style={[TYPOGRAPHY.body, { color: palette.textMuted }]}>
              {t.sources.subtitle}
            </Text>
          </View>
          <IconButton
            icon="refresh"
            variant="surface"
            size="md"
            onPress={refresh}
          />
        </View>

        {EDITION_GROUPS.map((groupLang) => {
          const groupColor = EDITION_COLORS[groupLang];
          const groupSources = NEWS_SOURCES.filter((s) => s.contentLang === groupLang);
          const isExpanded = expandedGroups[groupLang];

          const enabledInGroup = groupSources.filter((s) => enabledSources.includes(s.id));
          const offlineInGroup = enabledInGroup.filter((s) => {
            const st = statusMap.get(s.id);
            return st && !st.ok;
          });
          const onlineInGroup = enabledInGroup.filter((s) => statusMap.get(s.id)?.ok);

          return (
            <View key={groupLang} style={styles.groupSection}>
              <Pressable
                onPress={() => toggleGroup(groupLang)}
                style={({ pressed }) => [
                  styles.groupHeader,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
              >
                <View style={styles.groupHeaderLeft}>
                  <View style={[styles.groupDot, { backgroundColor: groupColor }]} />
                  <Text style={[styles.groupTitle, { color: palette.text }]}>
                    {t.editions[groupLang]}
                  </Text>
                  <Text style={[styles.groupCount, { color: palette.textMuted }]}>
                    ({groupSources.length})
                  </Text>
                </View>

                <View style={styles.groupHeaderRight}>
                  {enabledInGroup.length === 0 ? (
                    <Tag label={t.sources.disabled} size="xs" variant="neutral" />
                  ) : offlineInGroup.length > 0 ? (
                    <Tag
                      label={t.sources.offlineCount.replace('{n}', String(offlineInGroup.length))}
                      size="xs"
                      variant="accent"
                    />
                  ) : (
                    <Tag
                      label={t.sources.onlineCount
                        .replace('{ok}', String(onlineInGroup.length))
                        .replace('{total}', String(enabledInGroup.length))}
                      size="xs"
                      variant="neutral"
                    />
                  )}
                  <Ionicons
                    name={isExpanded ? 'chevron-down' : 'chevron-forward'}
                    size={16}
                    color={palette.textMuted}
                  />
                </View>
              </Pressable>

              {isExpanded && (
                <View
                  style={[
                    styles.grid,
                    layout.isPhone ? styles.gridSingle : styles.gridMulti,
                  ]}
                >
                  {groupSources.map((src) => {
                    const enabled = enabledSources.includes(src.id);
                    const status = statusMap.get(src.id);
                    const isOffline = enabled && status && !status.ok;
                    const primaryName = language === 'zh' ? src.nameZh : src.nameEn;
                    const secondaryName = language === 'zh' ? src.nameEn : src.nameZh;

                    return (
                      <Card
                        key={src.id}
                        noPadding
                        onPress={() => onBrowseSource(src.id)}
                        style={[
                          styles.card,
                          !layout.isPhone && styles.cardHalf,
                        ]}
                      >
                        <View style={[styles.accentBar, { backgroundColor: groupColor }]} />
                        <View style={styles.cardBody}>
                          <View style={styles.cardLeft}>
                            <View style={styles.titleLine}>
                              <Text style={[styles.namePrimary, { color: palette.text }]} numberOfLines={1}>
                                {primaryName}
                              </Text>
                              <Text style={[styles.nameSecondary, { color: palette.textMuted }]} numberOfLines={1}>
                                {secondaryName}
                              </Text>
                            </View>

                            <View style={styles.metaLine}>
                              <Tag
                                label={src.feedType === 'api' ? t.sources.liveApi : t.sources.rssFeed}
                                size="xs"
                                variant="neutral"
                              />
                              {!enabled ? (
                                <Tag label={t.sources.disabled} size="xs" variant="neutral" />
                              ) : isOffline ? (
                                <Tag
                                  label={
                                    status?.error
                                      ? `${t.sources.fetchError} (${status.error})`
                                      : t.sources.fetchError
                                  }
                                  size="xs"
                                  variant="accent"
                                />
                              ) : status?.ok ? (
                                <View style={styles.onlineRow}>
                                  <View style={styles.onlineDot} />
                                  <Text style={[styles.countText, { color: palette.textMuted }]}>
                                    {t.sources.articlesLoaded.replace('{n}', String(status.count))}
                                  </Text>
                                </View>
                              ) : (
                                <Text style={[styles.countText, { color: palette.textMuted }]}>
                                  —
                                </Text>
                              )}
                            </View>
                          </View>

                          <View style={styles.cardRight}>
                            <Toggle
                              value={enabled}
                              onValueChange={() => toggleSource(src.id)}
                              activeColor={groupColor}
                            />
                            <Ionicons name="chevron-forward" size={16} color={groupColor} />
                          </View>
                        </View>
                      </Card>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: SPACING.lg,
    alignItems: 'center',
    paddingBottom: SPACING.xxl,
  },
  inner: {
    width: '100%',
    gap: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  groupSection: {
    gap: SPACING.sm,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADII.control,
    borderWidth: 1,
  },
  groupHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  groupDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  groupTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  groupCount: {
    fontSize: 13,
    fontWeight: '600',
  },
  groupHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  grid: {
    gap: SPACING.sm,
  },
  gridSingle: {
    flexDirection: 'column',
  },
  gridMulti: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    flexDirection: 'row',
  },
  cardHalf: {
    width: '49.2%',
  },
  accentBar: {
    width: 3,
  },
  cardBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    gap: SPACING.sm + 2,
  },
  cardLeft: {
    flex: 1,
    gap: 5,
  },
  titleLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  namePrimary: {
    fontSize: 15,
    fontWeight: '700',
    flexShrink: 1,
  },
  nameSecondary: {
    fontSize: 12,
    fontWeight: '500',
    flexShrink: 1,
  },
  metaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  countText: {
    fontSize: 12,
    fontWeight: '500',
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
