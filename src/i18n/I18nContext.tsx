import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageCode, TRANSLATIONS, TranslationDict } from './translations';

const LANG_STORAGE_KEY = 'mynewz_language_v1';

interface I18nContextValue {
  language: LanguageCode;
  t: TranslationDict;
  setLanguage: (lang: LanguageCode) => void;
  formatRelativeTime: (isoDate: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  language: 'zh',
  t: TRANSLATIONS.zh,
  setLanguage: () => {},
  formatRelativeTime: () => '',
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>('zh');

  useEffect(() => {
    AsyncStorage.getItem(LANG_STORAGE_KEY)
      .then((saved) => {
        if (saved === 'zh' || saved === 'en' || saved === 'ms' || saved === 'ta') {
          setLanguageState(saved);
        }
      })
      .catch(() => {});
  }, []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    AsyncStorage.setItem(LANG_STORAGE_KEY, lang).catch(() => {});
  }, []);

  const t = TRANSLATIONS[language];

  const formatRelativeTime = useCallback(
    (isoDate: string): string => {
      const ts = Date.parse(isoDate);
      if (Number.isNaN(ts)) return '';
      const diffMs = Math.max(0, Date.now() - ts);
      const mins = Math.floor(diffMs / 60000);
      if (mins < 2) return t.time.justNow;
      if (mins < 60) return t.time.minutesAgo.replace('{n}', String(mins));
      const hours = Math.floor(mins / 60);
      if (hours < 24) return t.time.hoursAgo.replace('{n}', String(hours));
      const days = Math.floor(hours / 24);
      return t.time.daysAgo.replace('{n}', String(days));
    },
    [t]
  );

  const value = useMemo(
    () => ({ language, t, setLanguage, formatRelativeTime }),
    [language, t, setLanguage, formatRelativeTime]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
