import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { RADII } from '../../theme/tokens';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  compact = false,
  style,
}: SegmentedControlProps<T>) {
  const { palette } = useTheme();
  const verticalPad = size === 'sm' ? 5 : 8;

  return (
    <View
      style={[
        styles.track,
        {
          backgroundColor: palette.surfaceAlt,
          borderColor: palette.border,
          alignSelf: compact ? 'flex-start' : 'stretch',
        },
        style,
      ]}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={({ pressed }) => [
              styles.segment,
              !compact && { flex: 1 },
              {
                paddingVertical: verticalPad,
                paddingHorizontal: compact ? 10 : 8,
                backgroundColor: active ? palette.surface : 'transparent',
                borderColor: active ? palette.border : 'transparent',
                opacity: pressed && !active ? 0.75 : 1,
              },
            ]}
          >
            {opt.icon && (
              <Ionicons
                name={opt.icon}
                size={size === 'sm' ? 13 : 15}
                color={active ? palette.accent : palette.textMuted}
              />
            )}
            <Text
              style={[
                styles.label,
                {
                  fontSize: size === 'sm' ? 12 : 13,
                  color: active ? palette.text : palette.textMuted,
                  fontWeight: active ? '700' : '600',
                },
              ]}
              numberOfLines={1}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: RADII.control,
    borderWidth: 1,
    gap: 3,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: RADII.control - 3,
    borderWidth: 1,
  },
  label: {
    letterSpacing: 0.1,
  },
});
