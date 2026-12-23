import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Chip, SegmentedControl, SegmentOption, Tag } from '../components/ui';
import { useNews } from '../context/NewsContext';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useI18n } from '../i18n/I18nContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useTheme } from '../theme/ThemeContext';
import { RADII, READER_FONT_SIZES, ReaderFontSizeKey, SPACING, ThemeMode, TYPOGRAPHY } from '../theme/tokens';

const FONT_KEYS: ReaderFontSizeKey[] = ['sm', 'md', 'lg', 'xl'];

export function SettingsScreen() {
  const { palette, mode, setMode } = useTheme();
  const { language, setLanguage, t } = useI18n();
  const layout = useResponsiveLayout();
  const { readerFontSize, setReaderFontSize, clearCache, statuses, enabledSources } = useNews();
  const [cacheMsg, setCacheMsg] = useState(false);

  const okCount = statuses.filter((s) => s.ok).length;
  const totalCount = statuses.length || enabledSources.length;
  const sampleFont = READER_FONT_SIZES[readerFontSize];

  const themeOptions: SegmentOption<ThemeMode>[] = [
    { value: 'system', label: t.settings.appearanceSystem },
    { value: 'light', label: t.settings.appearanceLight },
    { value: 'dark', label: t.settings.appearanceDark },
  ];

  const fontOptions: SegmentOption<ReaderFontSizeKey>[] = FONT_KEYS.map((fk) => ({
    value: fk,
    label: t.settings.fontSizes[fk],
  }));

  const handleClearCache = async () => {
    await clearCache();
    setCacheMsg(true);
    setTimeout(() => setCacheMsg(false), 2500);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.bg }}
      contentContainerStyle={styles.scroll}
    >
      <View style={[styles.inner, { maxWidth: Math.min(layout.contentMaxWidth, 760) }]}>
        <Text style={[TYPOGRAPHY.screenTitle, { color: palette.text, marginBottom: SPACING.xs }]}>
          {t.settings.title}
        </Text>

        {/* Language */}
        <Card style={styles.card}>
          <Text style={[styles.cardTitle, { color: palette.text }]}>{t.settings.language}</Text>
          <Text style={[styles.cardDesc, { color: palette.textMuted }]}>
            {t.settings.languageDesc}
          </Text>
          <View style={styles.pillGrid}>
            {LANGUAGE_OPTIONS.map((opt) => (
              <Chip
                key={opt.code}
                label={opt.nativeLabel}
                active={language === opt.code}
                onPress={() => setLanguage(opt.code)}
                activeColor={palette.accent}
              />
            ))}
          </View>
        </Card>

        {/* Appearance */}
        <Card style={styles.card}>
          <Text style={[styles.cardTitle, { color: palette.text }]}>{t.settings.appearance}</Text>
          <SegmentedControl
            options={themeOptions}
            value={mode}
            onChange={setMode}
            size="md"
          />
        </Card>

        {/* Reader Typography */}
        <Card style={styles.card}>
          <Text style={[styles.cardTitle, { color: palette.text }]}>
            {t.settings.readerTypography}
          </Text>
          <SegmentedControl
            options={fontOptions}
            value={readerFontSize}
            onChange={setReaderFontSize}
            size="md"
          />
          <View
            style={[
              styles.sampleBox,
              { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
            ]}
          >
            <Text
              style={{
                color: palette.textSecondary,
                fontSize: sampleFont.body,
                lineHeight: sampleFont.lineHeight,
              }}
            >
              {t.settings.fontSample}
            </Text>
          </View>
        </Card>

        {/* Data & Storage */}
        <Card style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={[styles.cardTitle, { color: palette.text }]}>
              {t.settings.feedHealth}
            </Text>
            <Tag
              label={t.settings.sourcesOnline
                .replace('{ok}', String(okCount))
                .replace('{total}', String(totalCount))}
              size="sm"
              variant="accent"
            />
          </View>

          <Button
            label={cacheMsg ? t.settings.cacheCleared : t.settings.clearCache}
            icon="trash-outline"
            variant="secondary"
            fullWidth
            onPress={handleClearCache}
          />
        </Card>

        {/* About */}
        <Card style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={[styles.cardTitle, { color: palette.text }]}>{t.settings.about}</Text>
            <Tag label={t.settings.version} size="xs" variant="neutral" />
          </View>
          <Text style={[styles.cardDesc, { color: palette.textSecondary }]}>
            {t.settings.aboutDesc}
          </Text>
        </Card>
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
  card: {
    gap: SPACING.sm + 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 20,
  },
  pillGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  sampleBox: {
    padding: SPACING.md,
    borderRadius: RADII.control,
    borderWidth: 1,
    marginTop: 4,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
