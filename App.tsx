import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ENABLED_SOURCES_KEY, NewsProvider } from './src/context/NewsContext';
import { I18nProvider, useI18n } from './src/i18n/I18nContext';
import { LanguageCode } from './src/i18n/translations';
import { AdaptiveShell } from './src/navigation/AdaptiveShell';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { clearNewsCache } from './src/services/news/aggregator';
import { getDefaultSourcesForLanguage } from './src/services/news/sources';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';

const ONBOARDING_DONE_KEY = 'mynewz_onboarding_done_v1';

type LaunchStatus = 'loading' | 'onboarding' | 'ready';

function AppRoot() {
  const { palette } = useTheme();
  const { language, setLanguage } = useI18n();
  const [status, setStatus] = useState<LaunchStatus>('loading');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(ONBOARDING_DONE_KEY)
      .then((val) => {
        if (!active) return;
        setStatus(val === 'true' ? 'ready' : 'onboarding');
      })
      .catch(() => {
        if (active) setStatus('onboarding');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCompleteOnboarding = useCallback(
    async (chosenLang: LanguageCode) => {
      setLanguage(chosenLang);
      const initialSources = getDefaultSourcesForLanguage(chosenLang);
      await Promise.all([
        AsyncStorage.setItem(ENABLED_SOURCES_KEY, JSON.stringify(initialSources)),
        AsyncStorage.setItem(ONBOARDING_DONE_KEY, 'true'),
        clearNewsCache(),
      ]).catch(() => {});
      setStatus('ready');
    },
    [setLanguage]
  );

  return (
    <>
      <StatusBar style={palette.isDark ? 'light' : 'dark'} />
      {status === 'loading' ? (
        <View style={{ flex: 1, backgroundColor: palette.bg }} />
      ) : status === 'onboarding' ? (
        <OnboardingScreen
          initialLanguage={language}
          onComplete={handleCompleteOnboarding}
        />
      ) : (
        <NewsProvider>
          <AdaptiveShell />
        </NewsProvider>
      )}
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <I18nProvider>
          <AppRoot />
        </I18nProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
