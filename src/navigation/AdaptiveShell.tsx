import React, { useEffect, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ArticleReader } from '../components/ArticleReader';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useI18n } from '../i18n/I18nContext';
import { FeedScreen } from '../screens/FeedScreen';
import { SavedScreen } from '../screens/SavedScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { SourcesScreen } from '../screens/SourcesScreen';
import { NewsArticle, NewsSourceId } from '../services/news/types';
import { useTheme } from '../theme/ThemeContext';
import { RADII, SPACING } from '../theme/tokens';

type TabKey = 'feed' | 'sources' | 'saved' | 'settings';

const TAB_ITEMS: { key: TabKey; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'feed', icon: 'newspaper-outline', activeIcon: 'newspaper' },
  { key: 'sources', icon: 'grid-outline', activeIcon: 'grid' },
  { key: 'saved', icon: 'bookmark-outline', activeIcon: 'bookmark' },
  { key: 'settings', icon: 'settings-outline', activeIcon: 'settings' },
];

export function AdaptiveShell() {
  const { palette } = useTheme();
  const { t } = useI18n();
  const layout = useResponsiveLayout();
  const insets = useSafeAreaInsets();

  const [activeTab, setActiveTab] = useState<TabKey>('feed');
  const [selectedSource, setSelectedSource] = useState<NewsSourceId | 'all'>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selectedArticle && !layout.useSplitView) {
        setSelectedArticle(null);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [selectedArticle, layout.useSplitView]);

  const handleBrowseSource = (sourceId: NewsSourceId) => {
    setSelectedSource(sourceId);
    setActiveTab('feed');
  };

  const renderMainContent = () => {
    if (activeTab === 'sources') {
      return <SourcesScreen onBrowseSource={handleBrowseSource} />;
    }
    if (activeTab === 'settings') {
      return <SettingsScreen />;
    }

    const masterView =
      activeTab === 'feed' ? (
        <FeedScreen
          selectedSource={selectedSource}
          onSelectSource={setSelectedSource}
          selectedArticleId={selectedArticle?.id}
          onSelectArticle={setSelectedArticle}
          onOpenSources={() => setActiveTab('sources')}
        />
      ) : (
        <SavedScreen
          selectedArticleId={selectedArticle?.id}
          onSelectArticle={setSelectedArticle}
        />
      );

    if (layout.useSplitView) {
      return (
        <View style={styles.splitContainer}>
          <View
            style={[
              styles.masterPane,
              { borderRightColor: palette.border },
            ]}
          >
            {masterView}
          </View>
          <View style={styles.detailPane}>
            <ArticleReader article={selectedArticle} showBackButton={false} />
          </View>
        </View>
      );
    }

    if (selectedArticle) {
      return (
        <ArticleReader
          article={selectedArticle}
          showBackButton
          onBack={() => setSelectedArticle(null)}
        />
      );
    }

    return masterView;
  };

  const showPhoneBottomBar = layout.isPhone && !selectedArticle;

  return (
    <SafeAreaView
      style={[styles.root, { backgroundColor: palette.bg }]}
      edges={['top', 'left', 'right']}
    >
      <View style={styles.body}>
        {!layout.isPhone && (
          <View
            style={[
              styles.rail,
              layout.isWideTablet ? styles.railWide : styles.railCompact,
              {
                backgroundColor: palette.surface,
                borderRightColor: palette.border,
                paddingBottom: Math.max(insets.bottom, SPACING.lg),
              },
            ]}
          >
            <View style={styles.railBrand}>
              <View style={[styles.brandBadge, { backgroundColor: palette.accent }]}>
                <Text style={styles.brandBadgeText}>N</Text>
              </View>
              {layout.isWideTablet && (
                <Text style={[styles.brandTitle, { color: palette.text }]} numberOfLines={1}>
                  MyNewz
                </Text>
              )}
            </View>

            <View style={styles.railItems}>
              {TAB_ITEMS.map((item) => {
                const active = activeTab === item.key;
                return (
                  <Pressable
                    key={item.key}
                    onPress={() => {
                      setActiveTab(item.key);
                      if (!layout.useSplitView) setSelectedArticle(null);
                    }}
                    style={[
                      styles.railBtn,
                      layout.isWideTablet ? styles.railBtnWide : styles.railBtnCompact,
                      active && {
                        backgroundColor: palette.accentSoft,
                        borderColor: palette.accent,
                      },
                    ]}
                  >
                    <Ionicons
                      name={active ? item.activeIcon : item.icon}
                      size={20}
                      color={active ? palette.accent : palette.textMuted}
                    />
                    {layout.isWideTablet && (
                      <Text
                        style={[
                          styles.railLabel,
                          {
                            color: active ? palette.accent : palette.textSecondary,
                            fontWeight: active ? '700' : '600',
                          },
                        ]}
                      >
                        {t.tabs[item.key]}
                      </Text>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        <View style={styles.contentArea}>{renderMainContent()}</View>
      </View>

      {showPhoneBottomBar && (
        <View
          style={[
            styles.bottomBar,
            {
              backgroundColor: palette.surface,
              borderTopColor: palette.border,
              paddingBottom: Math.max(insets.bottom, 8),
            },
          ]}
        >
          {TAB_ITEMS.map((item) => {
            const active = activeTab === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setActiveTab(item.key)}
                style={styles.bottomTab}
              >
                <Ionicons
                  name={active ? item.activeIcon : item.icon}
                  size={21}
                  color={active ? palette.accent : palette.textMuted}
                />
                <Text
                  style={[
                    styles.bottomLabel,
                    {
                      color: active ? palette.accent : palette.textMuted,
                      fontWeight: active ? '700' : '500',
                    },
                  ]}
                >
                  {t.tabs[item.key]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
  },
  rail: {
    borderRightWidth: 1,
    paddingTop: SPACING.lg,
    paddingHorizontal: SPACING.sm,
    gap: SPACING.xl,
  },
  railCompact: {
    width: 72,
    alignItems: 'center',
  },
  railWide: {
    width: 204,
  },
  railBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: SPACING.sm,
  },
  brandBadge: {
    width: 34,
    height: 34,
    borderRadius: RADII.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBadgeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  railItems: {
    gap: 6,
  },
  railBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.control,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingVertical: 10,
  },
  railBtnCompact: {
    width: 46,
    justifyContent: 'center',
  },
  railBtnWide: {
    paddingHorizontal: 14,
    gap: 12,
  },
  railLabel: {
    fontSize: 14,
  },
  contentArea: {
    flex: 1,
  },
  splitContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  masterPane: {
    width: '43%',
    minWidth: 360,
    maxWidth: 520,
    borderRightWidth: 1,
  },
  detailPane: {
    flex: 1,
  },
  bottomBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 8,
  },
  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 4,
  },
  bottomLabel: {
    fontSize: 11,
  },
});
