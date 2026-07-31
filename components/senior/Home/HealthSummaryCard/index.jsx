/**
 * app/(senior)/components/Home/HealthSummaryCard/index.jsx
 *
 * Calm, one-sentence health reassurance card for Senior Home.
 * Never overwhelms with charts or medical jargon — provides a clear,
 * comforting confirmation of normal health metrics.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Body, Label } from '@/components/typography';

export default function HealthSummaryCard({
  statusText = 'All vitals normal',
  detailText = 'Heart rate 72 bpm • Blood pressure stable',
  isNormal = true,
  style,
}) {
  const iconColor = isNormal ? colors.primaryTeal : colors.warning;

  return (
    <View style={[styles.card, style]}>
      <View style={styles.iconWrap}>
        <Ionicons name="pulse" size={22} color={iconColor} />
      </View>

      <View style={styles.textWrap}>
        <Label style={styles.statusLabel} color={iconColor}>
          {statusText}
        </Label>
        <Body style={styles.detailText} color={colors.textPrimary}>
          {detailText}
        </Body>
      </View>

      <Ionicons
        name="checkmark-circle"
        size={22}
        color={colors.success}
        style={styles.checkIcon}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primaryTealLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  detailText: {
    fontSize: 14,
    fontWeight: '500',
  },
  checkIcon: {
    marginLeft: spacing.sm,
  },
});
