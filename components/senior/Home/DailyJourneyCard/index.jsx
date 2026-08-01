/**
 * app/(senior)/components/Home/DailyJourneyCard/index.jsx
 *
 * Card wrapper around JourneyTimeline for Senior Home.
 * Provides a clear overview of today's schedule and events.
 *
 * SMOOTH UI UPGRADE:
 *   - Smooth opacity fade-in on mount
 *   - Refined border and elevation shadow
 */

import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated } from 'react-native';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Caption } from '@/components/typography';
import JourneyTimeline from '@/components/senior/Journey/JourneyTimeline';

export default function DailyJourneyCard({
  items = [],
  onStepPress,
  style,
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.card, style, { opacity: fadeAnim }]}>
      <Animated.View style={styles.headerRow}>
        <Title style={styles.title}>Daily Schedule</Title>
        <Caption style={styles.badge}>Next Up</Caption>
      </Animated.View>

      <JourneyTimeline items={items} onStepPress={onStepPress} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    ...shadows.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  badge: {
    fontWeight: '700',
    color: colors.primaryBlue,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
});
