/**
 * components/caretaker/Dashboard/UpcomingJourneyCard/index.jsx
 *
 * Shows the senior's next scheduled journey for the caregiver dashboard.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

export default function UpcomingJourneyCard({
  destination = 'Lokhandwala Health Clinic',
  address = 'Lokhandwala Complex, Andheri West',
  time = '2:15 PM',
  eta = '12 min',
  distance = '0.8 km',
  style,
}) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          <Ionicons name="navigate" size={22} color={colors.primaryBlue} />
        </View>
        <View style={styles.textWrap}>
          <Label style={styles.sectionLabel}>Upcoming Journey</Label>
          <Title style={styles.destName} numberOfLines={1}>{destination}</Title>
          <Caption style={styles.address} color={colors.textSecondary} numberOfLines={1}>
            {address}
          </Caption>
        </View>
        <View style={styles.timePill}>
          <Caption style={styles.timeText}>{time}</Caption>
        </View>
      </View>

      <View style={styles.statsRow}>
        {[
          { icon: 'time-outline', label: 'ETA', value: eta },
          { icon: 'git-commit-outline', label: 'Distance', value: distance },
          { icon: 'walk-outline', label: 'Mode', value: 'Walking' },
        ].map((stat) => (
          <View key={stat.label} style={styles.statItem}>
            <Ionicons name={stat.icon} size={14} color={colors.textSecondary} />
            <Body style={styles.statValue}>{stat.value}</Body>
            <Caption color={colors.textSecondary}>{stat.label}</Caption>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.lg, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  iconWrap: {
    width: 44, height: 44, borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center', alignItems: 'center', marginRight: spacing.md,
  },
  textWrap: { flex: 1 },
  sectionLabel: {
    textTransform: 'uppercase', letterSpacing: 0.6,
    fontWeight: '700', fontSize: 10, color: colors.primaryBlue, marginBottom: 2,
  },
  destName: { fontSize: 16, fontWeight: '800' },
  address: { fontSize: 12 },
  timePill: {
    backgroundColor: colors.primaryBlueLight,
    paddingHorizontal: spacing.sm, paddingVertical: 5,
    borderRadius: radius.full, marginLeft: spacing.sm,
  },
  timeText: { fontWeight: '800', color: colors.primaryBlue, fontSize: 12 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    justifyContent: 'space-around',
  },
  statItem: { alignItems: 'center', gap: 2 },
  statValue: { fontWeight: '700', fontSize: 14 },
});
