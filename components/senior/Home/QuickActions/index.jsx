/**
 * components/senior/Home/QuickActions/index.jsx — Reusable Quick Actions Grid
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Subtitle } from '@/components/typography';

function QuickActionBox({ label, icon, color, bg, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionCard,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Quick action: ${label}`}
    >
      <View style={[styles.actionIconCircle, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={26} color={color} />
      </View>
      <Subtitle style={styles.actionLabel} numberOfLines={2}>
        {label}
      </Subtitle>
    </Pressable>
  );
}

export function QuickActions({ onActionPress }) {
  return (
    <View style={styles.actionsGrid}>
      <QuickActionBox
        label="Go Out"
        icon="navigate"
        color={colors.primaryBlue}
        bg={colors.primaryBlueLight}
        onPress={() => onActionPress('go')}
      />
      <QuickActionBox
        label="Where Am I"
        icon="location"
        color={colors.primaryTeal}
        bg={colors.primaryTealLight}
        onPress={() => onActionPress('find')}
      />
      <QuickActionBox
        label="My Health"
        icon="heart"
        color={colors.success}
        bg={colors.successLight}
        onPress={() => onActionPress('health')}
      />
      {/* No 'Call for Help' here: the floating SOS button is always on screen. */}
    </View>
  );
}

const styles = StyleSheet.create({
  actionsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  actionCard: {
    flex: 1,
    minHeight: 112,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  actionIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    textAlign: 'center',
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QuickActions;
