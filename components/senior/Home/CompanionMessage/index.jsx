/**
 * app/(senior)/components/Home/CompanionMessage/index.jsx
 *
 * Supportive, reassuring companion text card for Senior Home.
 * Displays a calm summary ("Everything looks good today...")
 * with a soft teal background tint and checkmark badge.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Body, Label } from '@/components/typography';

export default function CompanionMessage({
  message = 'Everything looks good today. Your watch is connected and safe zone is active.',
  statusLabel = 'All Systems Normal',
  style,
}) {
  return (
    <View
      style={[styles.card, style]}
      accessibilityRole="summary"
      accessibilityLabel={`Companion status: ${statusLabel}. ${message}`}
    >
      <View style={styles.iconWrap}>
        <Ionicons
          name="shield-checkmark"
          size={24}
          color={colors.primaryTeal}
        />
      </View>

      <View style={styles.textWrap}>
        <Label style={styles.statusLabel} color={colors.primaryTeal}>
          {statusLabel}
        </Label>
        <Body style={styles.messageText} color={colors.textPrimary}>
          {message}
        </Body>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryTealLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: `${colors.primaryTeal}30`,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  statusLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 2,
    fontWeight: '700',
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
});
