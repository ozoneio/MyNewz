import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { CONTROL_HEIGHT, RADII, TYPOGRAPHY } from '../../theme/tokens';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  icon?: keyof typeof Ionicons.glyphMap;
  fullWidth?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth = false,
  disabled = false,
  style,
}: ButtonProps) {
  const { palette } = useTheme();

  const height = size === 'sm' ? CONTROL_HEIGHT.sm : CONTROL_HEIGHT.md;
  const paddingHorizontal = size === 'sm' ? 12 : 16;

  const bg =
    variant === 'primary'
      ? palette.accent
      : variant === 'secondary'
        ? palette.surfaceAlt
        : 'transparent';

  const borderColor =
    variant === 'primary'
      ? palette.accent
      : variant === 'secondary'
        ? palette.border
        : 'transparent';

  const fg = variant === 'primary' ? '#FFFFFF' : palette.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          height,
          paddingHorizontal,
          backgroundColor: bg,
          borderColor,
          borderWidth: variant === 'ghost' ? 0 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {icon && <Ionicons name={icon} size={size === 'sm' ? 15 : 16} color={fg} />}
      <Text
        style={[
          TYPOGRAPHY.button,
          { color: fg, fontSize: size === 'sm' ? 13 : 14 },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADII.control,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
});
