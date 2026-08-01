/**
 * components/senior/Journey/TransportSelector/index.jsx
 *
 * Walking / Car travel mode pill selector for Journey screen.
 * UI-only — future integration with routing APIs will use this value
 * to select the appropriate route type.
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Label } from '@/components/typography';

const MODES = [
  { key: 'walking', label: 'Walking', icon: 'walk-outline' },
  { key: 'car', label: 'Car', icon: 'car-outline' },
];

export default function TransportSelector({
  selected = 'walking',
  onSelect,
  style,
}) {
  return (
    <View style={[styles.row, style]}>
      {MODES.map((mode) => {
        const isActive = selected === mode.key;
        return (
          <Pressable
            key={mode.key}
            style={({ pressed }) => [
              styles.pill,
              isActive && styles.pillActive,
              pressed && !isActive && styles.pillPressed,
            ]}
            onPress={() => onSelect?.(mode.key)}
            accessibilityRole="radio"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`${mode.label} travel mode`}
          >
            <Ionicons
              name={mode.icon}
              size={20}
              color={isActive ? colors.primaryBlue : colors.textSecondary}
            />
            <Label
              style={[styles.pillLabel, isActive && styles.pillLabelActive]}
            >
              {mode.label}
            </Label>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: 4,
    marginBottom: spacing.md,
    alignSelf: 'flex-start',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    gap: spacing.xs,
  },
  pillActive: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primaryBlue,
  },
  pillPressed: {
    backgroundColor: colors.divider,
  },
  pillLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  pillLabelActive: {
    color: colors.primaryBlue,
    fontWeight: '700',
  },
});
