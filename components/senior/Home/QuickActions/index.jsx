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
      <Subtitle style={styles.actionLabel} numberOfLines={1}>
        {label}
      </Subtitle>
    </Pressable>
  );
}

export function QuickActions({ onActionPress }) {
  return (
    <View style={styles.actionsGrid}>
      <QuickActionBox
        label="Go Somewhere"
        icon="navigate"
        color={colors.primaryBlue}
        bg={colors.primaryBlueLight}
        onPress={() => onActionPress('go')}
      />
      <QuickActionBox
        label="Find My Way"
        icon="location"
        color={colors.primaryTeal}
        bg={colors.primaryTealLight}
        onPress={() => onActionPress('find')}
      />
      <QuickActionBox
        label="Health Info"
        icon="heart"
        color={colors.success}
        bg={colors.successLight}
        onPress={() => onActionPress('health')}
      />
      <QuickActionBox
        label="Call for Help"
        icon="call"
        color={colors.error}
        bg={colors.errorLight}
        onPress={() => onActionPress('help')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  actionCard: {
    width: '47%',
    flexDirection: 'row',
    alignItems: 'center',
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
    marginRight: spacing.sm,
  },
  actionLabel: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
});

export default QuickActions;
