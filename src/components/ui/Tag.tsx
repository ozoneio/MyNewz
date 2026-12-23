import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { RADII } from '../../theme/tokens';

interface TagProps {
  label: string;
  size?: 'xs' | 'sm';
  variant?: 'neutral' | 'accent' | 'solidAccent' | 'overlay';
  dotColor?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function Tag({
  label,
  size = 'xs',
  variant = 'neutral',
  dotColor,
  onPress,
  style,
}: TagProps) {
  const { palette } = useTheme();

  let bg = palette.surfaceAlt;
  let borderColor = palette.border;
  let textColor = palette.textSecondary;

  if (variant === 'accent') {
    bg = palette.accentSoft;
    borderColor = palette.accent;
    textColor = palette.accent;
  } else if (variant === 'solidAccent') {
    bg = palette.accent;
    borderColor = palette.accent;
    textColor = '#FFFFFF';
  } else if (variant === 'overlay') {
    bg = 'rgba(0,0,0,0.55)';
    borderColor = 'rgba(255,255,255,0.24)';
    textColor = '#FFFFFF';
  }

  const tagStyle: StyleProp<ViewStyle> = [
    styles.base,
    size === 'sm' ? styles.sm : styles.xs,
    { backgroundColor: bg, borderColor },
    style,
  ];

  const inner = (
    <>
      {!!dotColor && <View style={[styles.dot, { backgroundColor: dotColor }]} />}
      <Text
        style={[
          styles.label,
          { color: textColor, fontSize: size === 'sm' ? 12 : 11 },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [tagStyle, pressed && { opacity: 0.8 }]}
      >
        {inner}
      </Pressable>
    );
  }

  return <View style={tagStyle}>{inner}</View>;
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: RADII.pill,
    borderWidth: 1,
    gap: 5,
  },
  xs: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  sm: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
