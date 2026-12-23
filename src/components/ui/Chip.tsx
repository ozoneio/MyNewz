import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { RADII } from '../../theme/tokens';

interface ChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
  dotColor?: string;
  activeColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function Chip({
  label,
  active,
  onPress,
  dotColor,
  activeColor,
  style,
}: ChipProps) {
  const { palette } = useTheme();

  const bg = active ? (activeColor ?? palette.text) : palette.surface;
  const borderColor = active ? (activeColor ?? palette.text) : palette.border;
  const textColor = active ? (activeColor ? '#FFFFFF' : palette.bg) : palette.textSecondary;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bg,
          borderColor,
          opacity: pressed ? 0.86 : 1,
        },
        style,
      ]}
    >
      {!!dotColor && (
        <View
          style={[
            styles.dot,
            { backgroundColor: active ? '#FFFFFF' : dotColor },
          ]}
        />
      )}
      <Text style={[styles.label, { color: textColor }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
});
