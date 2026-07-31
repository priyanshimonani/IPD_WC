/**
 * app/(senior)/components/Journey/DirectionCard/index.jsx
 *
 * Dedicated directional instruction card for Active Guidance Mode (Point 5).
 * Designed specifically to consume future L, R, S, D directional commands
 * from the navigation service and ESP32 wearable without UI redesign (Point 6).
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Heading, Subtitle, Caption } from '@/components/typography';

const COMMAND_MAP = {
  L: {
    icon: 'arrow-back',
    defaultText: 'Turn Left',
    color: colors.primaryBlue,
    bg: colors.primaryBlueLight,
  },
  R: {
    icon: 'arrow-forward',
    defaultText: 'Turn Right',
    color: colors.primaryBlue,
    bg: colors.primaryBlueLight,
  },
  S: {
    icon: 'arrow-up',
    defaultText: 'Continue Straight',
    color: colors.primaryTeal,
    bg: colors.primaryTealLight,
  },
  D: {
    icon: 'checkmark-circle',
    defaultText: 'Destination Reached',
    color: colors.success,
    bg: colors.primaryTealLight,
  },
};

export default function DirectionCard({
  command = 'R', // 'L' | 'R' | 'S' | 'D'
  instruction,
  distance = '50 meters',
  style,
}) {
  const config = COMMAND_MAP[command] || COMMAND_MAP.S;
  const displayText = instruction || config.defaultText;

  return (
    <View style={[styles.card, style]}>
      <View style={[styles.iconBadge, { backgroundColor: config.bg }]}>
        <Ionicons name={config.icon} size={36} color={config.color} />
      </View>

      <View style={styles.textWrap}>
        <Subtitle style={styles.instructionText}>{displayText}</Subtitle>
        <Heading style={styles.distanceText} color={config.color}>
          in {distance}
        </Heading>
      </View>

      <View style={styles.espBadge}>
        <Caption style={styles.espText} color={colors.textSecondary}>
          ESP32 • {command}
        </Caption>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 2,
    borderColor: colors.primaryBlueLight,
    ...shadows.md,
  },
  iconBadge: {
    width: 68,
    height: 68,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  textWrap: {
    flex: 1,
  },
  instructionText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  distanceText: {
    fontSize: 26,
    fontWeight: '800',
  },
  espBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  espText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
