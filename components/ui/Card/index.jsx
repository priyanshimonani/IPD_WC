/**
 * components/ui/Card/index.jsx
 *
 * Reusable surface container with consistent rounding, padding, and shadow.
 *
 * Props:
 *   variant   — 'default' | 'elevated' | 'outline'
 *   padding   — Custom padding override (uses spacing.lg by default)
 *   style     — Additional style override
 *   children  — Card content
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadows } from '../../../theme';

export default function Card({
  variant = 'default',
  padding,
  style,
  children,
  ...rest
}) {
  return (
    <View
      style={[
        styles.base,
        styles[variant] ?? styles.default,
        padding !== undefined && { padding },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    backgroundColor: colors.surface,
  },
  default: {
    ...shadows.md,
  },
  elevated: {
    ...shadows.lg,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: colors.divider,
    // No shadow for outline variant
  },
});
