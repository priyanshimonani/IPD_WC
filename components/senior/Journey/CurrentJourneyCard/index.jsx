/**
 * app/(senior)/components/Journey/CurrentJourneyCard/index.jsx
 *
 * Current Journey overview card for Active Guidance Mode (Point 4).
 * Displays destination title, ETA, remaining distance, current instruction,
 * and travel progress bar.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

function JourneyProgress({ progress = 0.35, elapsedText = '4 min', remainingText = '8 min left' }) {
  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <View style={styles.progContainer}>
      <View style={styles.progLabelsRow}>
        <Caption style={styles.elapsed}>{elapsedText} traveled</Caption>
        <Caption style={styles.remaining} color={colors.primaryBlue}>
          {remainingText}
        </Caption>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${clamped * 100}%` }]} />
      </View>
    </View>
  );
}

export default function CurrentJourneyCard({
  destinationName = 'Lokhandwala Health Clinic',
  address = 'Lokhandwala Complex, Andheri West',
  eta = '12 min',
  remainingDistance = '0.8 km',
  progress = 0.35,
  style,
}) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          <Ionicons name="navigate" size={20} color={colors.primaryBlue} />
        </View>

        <View style={styles.titleWrap}>
          <Label style={styles.goingToLabel} color={colors.primaryBlue}>
            Going To
          </Label>
          <Title style={styles.destName} numberOfLines={2}>
            {destinationName}
          </Title>
          <Body style={styles.address} numberOfLines={2}>
            {address}
          </Body>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Label style={styles.statLabel}>Est. Time</Label>
          <Title style={styles.statValue}>{eta}</Title>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Label style={styles.statLabel}>Distance Left</Label>
          <Title style={styles.statValue}>{remainingDistance}</Title>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBox}>
          <Label style={styles.statLabel}>Mode</Label>
          <Title style={styles.statValue}>Walking</Title>
        </View>
      </View>

      <JourneyProgress
        progress={progress}
        elapsedText="0.4 km"
        remainingText={`${eta} left`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  titleWrap: {
    flex: 1,
  },
  goingToLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '700',
    marginBottom: 2,
  },
  destName: {
    fontSize: 18,
    fontWeight: '700',
  },
  address: {
    fontSize: 13,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: colors.divider,
  },
  progContainer: {
    width: '100%',
    paddingVertical: spacing.xs,
  },
  progLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  elapsed: {
    fontWeight: '500',
  },
  remaining: {
    fontWeight: '700',
  },
  track: {
    width: '100%',
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.primaryBlueLight,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.primaryBlue,
    borderRadius: radius.full,
  },
});
