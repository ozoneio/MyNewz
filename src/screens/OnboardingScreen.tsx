import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, Card, Tag } from '../components/ui';
import { LANGUAGE_OPTIONS, LanguageCode, TRANSLATIONS } from '../i18n/translations';
import { EDITION_COLORS } from '../services/news/sources';
import { useTheme } from '../theme/ThemeContext';
import { RADII, SPACING, TYPOGRAPHY } from '../theme/tokens';

interface OnboardingScreenProps {
  initialLanguage?: LanguageCode;
  onComplete: (language: LanguageCode) => void;
}

function getEditionDotColor(code: LanguageCode): string {
  if (code === 'zh') return EDITION_COLORS.zh;
  if (code === 'ms') return EDITION_COLORS.ms;
  return EDITION_COLORS.en;
}

export function OnboardingScreen({
  initialLanguage = 'zh',
  onComplete,
}: OnboardingScreenProps) {
  const { palette } = useTheme();
  const [selected, setSelected] = useState<LanguageCode>(initialLanguage);
  const t = TRANSLATIONS[selected];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.bg }]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.brandRow}>
            <View style={[styles.brandBadge, { backgroundColor: palette.accent }]}>
              <Text style={styles.brandBadgeText}>N</Text>
            </View>
            <Text style={[styles.brandTitle, { color: palette.text }]}>MyNewz</Text>
          </View>

          <View style={styles.header}>
            <Text style={[TYPOGRAPHY.screenTitle, { color: palette.text }]}>
              {t.onboarding.title}
            </Text>
            <Text style={[TYPOGRAPHY.body, { color: palette.textMuted }]}>
              {t.onboarding.subtitle}
            </Text>
          </View>

          <View style={styles.optionsList}>
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = selected === opt.code;
              const dotColor = getEditionDotColor(opt.code);

              return (
                <Card
                  key={opt.code}
                  selected={isSelected}
                  onPress={() => setSelected(opt.code)}
                  padding={SPACING.md + 2}
                >
                  <View style={styles.optionRow}>
                    <View style={styles.optionLeft}>
                      <View style={[styles.langDot, { backgroundColor: dotColor }]} />
                      <View style={styles.optionTextWrap}>
                        <Text style={[styles.nativeName, { color: palette.text }]}>
                          {opt.nativeLabel}
                        </Text>
                        <Text style={[styles.englishName, { color: palette.textMuted }]}>
                          {opt.label}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.optionRight}>
                      <Tag
                        label={t.onboarding.sourcesHint[opt.code]}
                        size="xs"
                        variant={isSelected ? 'accent' : 'neutral'}
                      />
                      <Ionicons
                        name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                        size={22}
                        color={isSelected ? palette.accent : palette.border}
                      />
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>

          <Button
            label={t.onboarding.continueBtn}
            variant="primary"
            size="md"
            icon="arrow-forward"
            fullWidth
            onPress={() => onComplete(selected)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  container: {
    width: '100%',
    maxWidth: 520,
    gap: SPACING.lg,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandBadge: {
    width: 36,
    height: 36,
    borderRadius: RADII.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBadgeText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  header: {
    gap: 6,
  },
  optionsList: {
    gap: SPACING.sm + 2,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },
  langDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  optionTextWrap: {
    gap: 2,
    flexShrink: 1,
  },
  nativeName: {
    fontSize: 16,
    fontWeight: '700',
  },
  englishName: {
    fontSize: 12,
    fontWeight: '500',
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
});
