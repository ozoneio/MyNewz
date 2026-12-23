export type ThemeMode = 'system' | 'light' | 'dark';

export interface ThemePalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  cardShadow: string;
  isDark: boolean;
}

export const LIGHT_PALETTE: ThemePalette = {
  bg: '#FAF9F6',
  surface: '#FFFFFF',
  surfaceAlt: '#F3F2EE',
  border: '#E5E5E0',
  text: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#6B7280',
  accent: '#C81E1E',
  accentSoft: '#FEF2F2',
  accentText: '#FFFFFF',
  cardShadow: 'rgba(17, 24, 39, 0.06)',
  isDark: false,
};

export const DARK_PALETTE: ThemePalette = {
  bg: '#0D0E11',
  surface: '#16181D',
  surfaceAlt: '#1D2027',
  border: '#272A34',
  text: '#F3F4F6',
  textSecondary: '#D1D5DB',
  textMuted: '#9CA3AF',
  accent: '#EF4444',
  accentSoft: 'rgba(239, 68, 68, 0.14)',
  accentText: '#FFFFFF',
  cardShadow: 'rgba(0, 0, 0, 0.35)',
  isDark: true,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const RADII = {
  sm: 8,
  control: 10,
  media: 10,
  card: 14,
  md: 10,
  lg: 14,
  xl: 18,
  pill: 999,
} as const;

export const CONTROL_HEIGHT = {
  xs: 28,
  sm: 34,
  md: 40,
  lg: 44,
} as const;

export const TYPOGRAPHY = {
  screenTitle: {
    fontSize: 26,
    fontWeight: '800' as const,
    letterSpacing: -0.5,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700' as const,
    letterSpacing: 0.6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    lineHeight: 23,
    letterSpacing: -0.15,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 19,
  },
  meta: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 0.2,
  },
  button: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
} as const;

export const READER_FONT_SIZES = {
  sm: { body: 15, lineHeight: 24, title: 22 },
  md: { body: 17, lineHeight: 28, title: 24 },
  lg: { body: 19, lineHeight: 31, title: 27 },
  xl: { body: 22, lineHeight: 35, title: 30 },
} as const;

export type ReaderFontSizeKey = keyof typeof READER_FONT_SIZES;
