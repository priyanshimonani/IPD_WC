/**
 * app/(senior)/components/Journey/RouteCard/index.jsx
 *
 * Pre-trip destination overview card for WearCare Journey screen.
 * Displays destination title, estimated travel time (ETA), distance,
 * and selected travel mode (Walking / Car).
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Caption, Label } from '@/components/typography';

export default function RouteCard({
  title = 'Lokhandwala Health Clinic',
  address = 'Lokhandwala Complex, Andheri West',
  eta = '12 min',
  distance = '0.8 km',
  travelMode = 'Walking',
  style,
}) {
  const isWalking = travelMode.toLowerCase() === 'walking';

  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Ionicons name="map" size={24} color={colors.primaryBlue} />
        </View>
        <View style={styles.textWrap}>
          <Label style={styles.badge} color={colors.primaryBlue}>
            Selected Route
          </Label>
          <Title style={styles.titleText}>{title}</Title>
          <Body style={styles.addressText} color={colors.textSecondary}>
            {address}
          </Body>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Ionicons
            name="time-outline"
            size={18}
            color={colors.textSecondary}
          />
          <Title style={styles.statValue}>{eta}</Title>
          <Caption style={styles.statLabel}>Est. Time</Caption>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Ionicons
            name="git-commit-outline"
            size={18}
            color={colors.textSecondary}
          />
          <Title style={styles.statValue}>{distance}</Title>
          <Caption style={styles.statLabel}>Distance</Caption>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <Ionicons
            name={isWalking ? 'walk-outline' : 'car-outline'}
            size={18}
            color={colors.textSecondary}
          />
          <Title style={styles.statValue}>{travelMode}</Title>
          <Caption style={styles.statLabel}>Mode</Caption>
        </View>
      </View>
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  badge: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '700',
    marginBottom: 2,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '700',
  },
  addressText: {
    fontSize: 13,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 11,
  },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: colors.divider,
  },
});
