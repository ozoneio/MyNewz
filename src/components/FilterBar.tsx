import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useI18n } from '../i18n/I18nContext';
import { NEWS_SOURCES } from '../services/news/sources';
import { NewsCategory, NewsContentLang, NewsSourceId } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { SPACING } from '../theme/tokens';
import { Chip, SegmentedControl, SegmentOption } from './ui';

export type EditionFilter = 'all' | NewsContentLang;

const EDITION_ORDER: NewsContentLang[] = ['zh', 'en', 'ms'];

const CATEGORIES: NewsCategory[] = [
  'all',
  'local',
  'business',
  'world',
  'tech',
  'sports',
  'entertainment',
  'opinion',
];

interface FilterBarProps {
  selectedEdition: EditionFilter;
  onSelectEdition: (edition: EditionFilter) => void;
  selectedSource: NewsSourceId | 'all';
  onSelectSource: (source: NewsSourceId | 'all') => void;
  selectedCategory: NewsCategory;
  onSelectCategory: (cat: NewsCategory) => void;
  enabledSources: NewsSourceId[];
}

export function FilterBar({
  selectedEdition,
  onSelectEdition,
  selectedSource,
  onSelectSource,
  selectedCategory,
  onSelectCategory,
  enabledSources,
}: FilterBarProps) {
  const { palette } = useTheme();
  const { language, t } = useI18n();

  const activeEditions = useMemo(() => {
    const present = new Set(
      NEWS_SOURCES.filter((s) => enabledSources.includes(s.id)).map((s) => s.contentLang)
    );
    return EDITION_ORDER.filter((ed) => present.has(ed));
  }, [enabledSources]);

  const showEditionSelector = activeEditions.length > 1;

  const editionOptions: SegmentOption<EditionFilter>[] = useMemo(
    () => [
      { value: 'all', label: t.editions.all },
      ...activeEditions.map((ed) => ({ value: ed, label: t.editions[ed] })),
    ],
    [activeEditions, t]
  );

  const visibleSources = NEWS_SOURCES.filter(
    (s) =>
      enabledSources.includes(s.id) &&
      (selectedEdition === 'all' || s.contentLang === selectedEdition)
  );

  return (
    <View style={styles.wrapper}>
      {showEditionSelector && (
        <View style={styles.editionWrap}>
          <SegmentedControl
            options={editionOptions}
            value={selectedEdition}
            onChange={onSelectEdition}
            size="sm"
          />
        </View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollRow}
      >
        <Chip
          label={t.feed.allSources}
          active={selectedSource === 'all'}
          onPress={() => onSelectSource('all')}
        />

        {visibleSources.map((src) => (
          <Chip
            key={src.id}
            label={language === 'zh' ? src.nameZh : src.nameEn}
            active={selectedSource === src.id}
            onPress={() => onSelectSource(src.id)}
            dotColor={src.color}
            activeColor={src.color}
          />
        ))}
      </ScrollView>

      <View style={[styles.catBar, { borderBottomColor: palette.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollRow}
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => onSelectCategory(cat)}
                style={[
                  styles.catTab,
                  {
                    borderBottomColor: active ? palette.accent : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.catText,
                    {
                      color: active ? palette.text : palette.textMuted,
                      fontWeight: active ? '700' : '500',
                    },
                  ]}
                >
                  {t.categories[cat]}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
    paddingTop: SPACING.sm + 2,
    paddingBottom: SPACING.sm,
  },
  editionWrap: {
    paddingHorizontal: SPACING.lg,
  },
  scrollRow: {
    paddingHorizontal: SPACING.lg,
    gap: 8,
    alignItems: 'center',
  },
  catBar: {
    borderBottomWidth: 1,
  },
  catTab: {
    paddingHorizontal: 6,
    paddingVertical: 8,
    marginRight: 8,
    borderBottomWidth: 2,
  },
  catText: {
    fontSize: 13,
  },
});
