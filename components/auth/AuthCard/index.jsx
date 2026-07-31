/**
 * components/auth/AuthCard/index.jsx
 *
 * White card container for authentication forms.
 * Provides consistent surface, shadow, and rounding on all auth screens.
 *
 * Props:
 *   style     — Additional style override
 *   children  — Form content
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadows } from '../../../theme';

export default function AuthCard({ style, children }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadows.md,
  },
});
