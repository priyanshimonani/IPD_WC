/**
 * components/senior/Journey/DirectionCard/index.jsx
 *
 * Dedicated directional instruction card for Active Guidance Mode.
 * Designed to consume L, R, S, D commands from ESP32/navigation service.
 *
 * UPGRADED: Direction arrow fills most of the card (96px icon).
 * Animated direction change via opacity crossfade.
 */

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Heading, Title, Body, Caption } from '@/components/typography';

const COMMAND_MAP = {
  L: { icon: 'arrow-back-circle', defaultText: 'Turn Left', color: colors.primaryBlue, bg: colors.primaryBlueLight },
  R: { icon: 'arrow-forward-circle', defaultText: 'Turn Right', color: colors.primaryBlue, bg: colors.primaryBlueLight },
  S: { icon: 'arrow-up-circle', defaultText: 'Continue Straight', color: colors.primaryTeal, bg: colors.primaryTealLight },
  D: { icon: 'checkmark-circle', defaultText: 'Destination Reached', color: colors.success, bg: `${colors.success}15` },
};

export default function DirectionCard({
  command = 'R',
  instruction,
  distance = '50 meters',
  style,
}) {
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const prevCommand = useRef(command);

  useEffect(() => {
    if (prevCommand.current !== command) {
      Animated.sequence([
        Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
      prevCommand.current = command;
    }
  }, [command, fadeAnim]);

  const config = COMMAND_MAP[command] || COMMAND_MAP.S;
  const displayText = instruction || config.defaultText;
  const isArrived = command === 'D';

  return (
    <View style={[styles.card, { borderColor: `${config.color}40` }, style]}>
      {/* Large centered direction arrow */}
      <Animated.View style={[styles.arrowWrap, { backgroundColor: config.bg }, { opacity: fadeAnim }]}>
        <Ionicons name={config.icon} size={96} color={config.color} />
      </Animated.View>

      {/* Instruction text */}
      <Animated.View style={[styles.textWrap, { opacity: fadeAnim }]}>
        <Body style={styles.instructionLabel} color={colors.textSecondary}>
          {isArrived ? 'Status' : 'Direction'}
        </Body>
        <Heading style={[styles.instructionText, { color: config.color }]}>
          {displayText}
        </Heading>

        {!isArrived && (
          <View style={styles.distanceRow}>
            <View style={[styles.distanceBadge, { backgroundColor: config.bg }]}>
              <Title style={[styles.distanceText, { color: config.color }]}>
                in {distance}
              </Title>
            </View>
          </View>
        )}
      </Animated.View>

      {/* ESP32 command label */}
      <View style={[styles.espBadge, { backgroundColor: config.bg }]}>
        <Caption style={[styles.espText, { color: config.color }]}>
          ESP32 → {command}
        </Caption>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderWidth: 2,
    alignItems: 'center',
    ...shadows.md,
  },
  arrowWrap: {
    width: 152,
    height: 152,
    borderRadius: 76,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  textWrap: {
    alignItems: 'center',
    width: '100%',
  },
  instructionLabel: {
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    fontSize: 11,
    marginBottom: spacing.xs,
  },
  instructionText: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 34,
    marginBottom: spacing.md,
  },
  distanceRow: {
    alignItems: 'center',
  },
  distanceBadge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  distanceText: {
    fontSize: 20,
    fontWeight: '800',
  },
  espBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  espText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
