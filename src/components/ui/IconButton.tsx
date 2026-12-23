import React from 'react';
import { GestureResponderEvent, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { CONTROL_HEIGHT, RADII } from '../../theme/tokens';

interface IconButtonProps {
  icon?: keyof typeof Ionicons.glyphMap;
  label?: string;
  onPress: (e: GestureResponderEvent) => void;
  size?: 'sm' | 'md';
  variant?: 'surface' | 'subtle' | 'ghost' | 'overlay';
  active?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  icon,
  label,
  onPress,
  size = 'sm',
  variant = 'subtle',
  active = false,
  accessibilityLabel,
  style,
}: IconButtonProps) {
  const { palette } = useTheme();
  const dim = size === 'sm' ? CONTROL_HEIGHT.sm : CONTROL_HEIGHT.md;

  let bg = 'transparent';
  let borderColor = 'transparent';
  let borderWidth = 0;
  let fg = active ? palette.accent : palette.text;

  if (variant === 'surface') {
    bg = active ? palette.accentSoft : palette.surface;
    borderColor = active ? palette.accent : palette.border;
    borderWidth = 1;
  } else if (variant === 'subtle') {
    bg = active ? palette.accentSoft : palette.surfaceAlt;
    borderColor = active ? palette.accent : palette.border;
    borderWidth = 1;
  } else if (variant === 'overlay') {
    bg = 'rgba(0,0,0,0.48)';
    borderColor = 'rgba(255,255,255,0.22)';
    borderWidth = 1;
    fg = active ? '#FCA5A5' : '#FFFFFF';
  } else if (variant === 'ghost') {
    fg = active ? palette.accent : palette.textMuted;
  }

  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        {
          width: dim,
          height: dim,
          backgroundColor: bg,
          borderColor,
          borderWidth,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      {icon ? (
        <Ionicons name={icon} size={size === 'sm' ? 17 : 19} color={fg} />
      ) : (
        <Text style={[styles.labelText, { color: fg }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADII.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
