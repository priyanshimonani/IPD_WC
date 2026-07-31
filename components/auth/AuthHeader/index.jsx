/**
 * components/auth/AuthHeader/index.jsx
 *
 * Reusable header used on every authentication screen.
 * Contains: role badge (optional back), screen title, subtitle.
 * Ensures consistent vertical spacing across the auth flow.
 *
 * Props:
 *   title       — Main screen title (e.g. "Welcome Back")
 *   subtitle    — Supporting text below title
 *   roleLabel   — Role badge text (e.g. "Senior"). Shows ← chevron.
 *   onBack      — Called when role badge / back area is pressed
 *   showLogo    — Show the WearCare logo mark above title (default: false)
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../../theme';
import { Heading } from '../../typography';
import { Body } from '../../typography';
import { Caption } from '../../typography';

// ── WearCare Logo Mark ─────────────────────────────────────────
function LogoMark({ size = 48 }) {
  return (
    <View
      style={[
        styles.logoCircle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Ionicons name="pulse" size={size * 0.45} color={colors.surface} />
    </View>
  );
}

export default function AuthHeader({
  title,
  subtitle,
  roleLabel,
  onBack,
  showLogo = false,
}) {
  return (
    <View style={styles.container}>
      {/* Role Badge / Back Row */}
      {roleLabel && onBack && (
        <Pressable
          style={styles.backRow}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={`Go back, currently selected role: ${roleLabel}`}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons
            name="chevron-back"
            size={18}
            color={colors.primaryBlue}
          />
          <Caption style={styles.roleLabel} color={colors.primaryBlue}>
            {roleLabel}
          </Caption>
        </Pressable>
      )}

      {/* Optional Logo */}
      {showLogo && (
        <View style={styles.logoRow}>
          <LogoMark size={48} />
        </View>
      )}

      {/* Title & Subtitle */}
      <Heading style={styles.title}>{title}</Heading>
      {subtitle && (
        <Body style={styles.subtitle}>{subtitle}</Body>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.primaryBlueLight,
  },
  roleLabel: {
    marginLeft: 2,
    fontWeight: '600',
  },
  logoRow: {
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.sm,
  },
  subtitle: {
    lineHeight: 24,
  },
});
