import React from 'react';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { RADII, SPACING } from '../../theme/tokens';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  selected?: boolean;
  noPadding?: boolean;
  padding?: number;
  style?: StyleProp<ViewStyle>;
}

export function Card({
  children,
  onPress,
  selected = false,
  noPadding = false,
  padding = SPACING.lg,
  style,
}: CardProps) {
  const { palette } = useTheme();

  const cardStyle: StyleProp<ViewStyle> = [
    styles.base,
    {
      backgroundColor: selected ? palette.surfaceAlt : palette.surface,
      borderColor: selected ? palette.accent : palette.border,
      padding: noPadding ? 0 : padding,
    },
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [cardStyle, pressed && { opacity: 0.94 }]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADII.card,
    borderWidth: 1,
    overflow: 'hidden',
  },
});
