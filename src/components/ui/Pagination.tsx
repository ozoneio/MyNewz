import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { CONTROL_HEIGHT, RADII, SPACING } from '../../theme/tokens';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  prevLabel: string;
  nextLabel: string;
  pageOfLabel: string;
}

type PageToken = number | 'ellipsis-left' | 'ellipsis-right';

function buildPageTokens(current: number, total: number): PageToken[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const tokens: PageToken[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) tokens.push('ellipsis-left');
  for (let p = start; p <= end; p++) tokens.push(p);
  if (end < total - 1) tokens.push('ellipsis-right');
  tokens.push(total);
  return tokens;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  prevLabel,
  nextLabel,
  pageOfLabel,
}: PaginationProps) {
  const { palette } = useTheme();

  if (totalPages <= 1) return null;

  const tokens = buildPageTokens(currentPage, totalPages);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  return (
    <View style={styles.container}>
      <View style={styles.controlsRow}>
        <Pressable
          disabled={isFirst}
          onPress={() => onPageChange(currentPage - 1)}
          style={({ pressed }) => [
            styles.navBtn,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
              opacity: isFirst ? 0.4 : pressed ? 0.8 : 1,
            },
          ]}
        >
          <Ionicons name="chevron-back" size={15} color={palette.text} />
          <Text style={[styles.navText, { color: palette.text }]} numberOfLines={1}>
            {prevLabel}
          </Text>
        </Pressable>

        <View style={styles.pagesRow}>
          {tokens.map((tok) => {
            if (typeof tok !== 'number') {
              return (
                <Text key={tok} style={[styles.ellipsis, { color: palette.textMuted }]}>
                  …
                </Text>
              );
            }
            const active = tok === currentPage;
            return (
              <Pressable
                key={tok}
                onPress={() => onPageChange(tok)}
                style={({ pressed }) => [
                  styles.pageBtn,
                  {
                    backgroundColor: active ? palette.accent : palette.surface,
                    borderColor: active ? palette.accent : palette.border,
                    opacity: pressed && !active ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.pageText,
                    { color: active ? '#FFFFFF' : palette.textSecondary },
                  ]}
                >
                  {tok}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          disabled={isLast}
          onPress={() => onPageChange(currentPage + 1)}
          style={({ pressed }) => [
            styles.navBtn,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
              opacity: isLast ? 0.4 : pressed ? 0.8 : 1,
            },
          ]}
        >
          <Text style={[styles.navText, { color: palette.text }]} numberOfLines={1}>
            {nextLabel}
          </Text>
          <Ionicons name="chevron-forward" size={15} color={palette.text} />
        </Pressable>
      </View>

      <Text style={[styles.caption, { color: palette.textMuted }]}>
        {pageOfLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  navBtn: {
    height: CONTROL_HEIGHT.sm,
    paddingHorizontal: 10,
    borderRadius: RADII.control,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  navText: {
    fontSize: 12,
    fontWeight: '600',
  },
  pagesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pageBtn: {
    minWidth: CONTROL_HEIGHT.sm,
    height: CONTROL_HEIGHT.sm,
    paddingHorizontal: 8,
    borderRadius: RADII.control,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageText: {
    fontSize: 13,
    fontWeight: '700',
  },
  ellipsis: {
    paddingHorizontal: 4,
    fontSize: 13,
    fontWeight: '600',
  },
  caption: {
    fontSize: 12,
    fontWeight: '500',
  },
});
