import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { RADII, SPACING } from '../../theme/tokens';
import { Tag } from './Tag';

interface BannerProps {
  variant: 'live' | 'info';
  text: string;
  badgeText?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function Banner({
  variant,
  text,
  badgeText,
  icon,
  onPress,
  style,
}: BannerProps) {
  const { palette } = useTheme();
  const isLive = variant === 'live';

  const containerStyle: StyleProp<ViewStyle> = [
    styles.base,
    {
      backgroundColor: isLive ? palette.accentSoft : palette.surfaceAlt,
      borderColor: isLive ? palette.accent : palette.border,
    },
    style,
  ];

  const inner = (
    <>
      {isLive && badgeText ? (
        <Tag label={badgeText} variant="solidAccent" size="xs" />
      ) : icon ? (
        <Ionicons name={icon} size={15} color={palette.textMuted} />
      ) : null}

      <Text
        style={[
          styles.text,
          {
            color: isLive ? palette.text : palette.textMuted,
            fontWeight: isLive ? '600' : '500',
          },
        ]}
        numberOfLines={1}
      >
        {text}
      </Text>

      {onPress && (
        <Ionicons
          name="chevron-forward"
          size={14}
          color={isLive ? palette.accent : palette.textMuted}
        />
      )}
    </>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [containerStyle, pressed && { opacity: 0.88 }]}
      >
        {inner}
      </Pressable>
    );
  }

  return <View style={containerStyle}>{inner}</View>;
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADII.control,
    borderWidth: 1,
  },
  text: {
    flex: 1,
    fontSize: 13,
  },
});
