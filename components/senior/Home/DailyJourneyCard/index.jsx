/**
 * app/(senior)/components/Home/DailyJourneyCard/index.jsx
 *
 * Card wrapper around JourneyTimeline for Senior Home.
 * Provides a clear overview of today's schedule and events.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Caption } from '@/components/typography';
import JourneyTimeline from '@/components/senior/Journey/JourneyTimeline';

export default function DailyJourneyCard({
  items = [],
  onStepPress,
  style,
}) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.headerRow}>
        <Title style={styles.title}>Daily Schedule</Title>
        <Caption style={styles.badge}>Next Up</Caption>
      </View>

      <JourneyTimeline items={items} onStepPress={onStepPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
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
    fontWeight: '600',
    color: colors.primaryBlue,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
