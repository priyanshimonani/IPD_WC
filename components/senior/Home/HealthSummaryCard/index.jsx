/**
 * app/(senior)/components/Home/HealthSummaryCard/index.jsx
 *
 * Calm, one-sentence health reassurance card for Senior Home.
 * Never overwhelms with charts or medical jargon — provides a clear,
 * comforting confirmation of normal health metrics.
 *
 * SMOOTH UI UPGRADE:
 *   - Continuous gentle heartbeat pulse animation on icon
 *   - Refined border and card elevation
 */

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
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
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <View style={[styles.card, style]}>
      <Animated.View
        style={[
          styles.iconWrap,
          { transform: [{ scale: pulseAnim }] },
        ]}
      >
        <Ionicons name="pulse" size={24} color={iconColor} />
      </Animated.View>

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
        size={24}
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
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    ...shadows.sm,
  },
  iconWrap: {
    width: 48,
    height: 48,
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
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 3,
  },
  detailText: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  checkIcon: {
    marginLeft: spacing.sm,
  },
});
