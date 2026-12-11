/**
 * app/(senior)/components/Location/RoutePreview/index.jsx
 *
 * Visual route preview graphic for WearCare Journey & Location screens.
 * Displays start point (Home), dashed route line, and destination pin.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Label, Caption } from '@/components/typography';

export default function RoutePreview({
  origin = 'Home Base',
  destination = 'Lokhandwala Health Clinic',
  eta = '12 min',
  distance = '0.8 km',
  style,
}) {
  return (
    <View style={[styles.card, style]} accessibilityRole="image">
      <View style={styles.topRow}>
        <Label style={styles.headerLabel}>Route Overview</Label>
        <Caption style={styles.statsText}>
          {distance} • {eta}
        </Caption>
      </View>

      <View style={styles.routeTrack}>
        {/* Origin Pin */}
        <View style={styles.pointWrap}>
          <View style={styles.originCircle}>
            <Ionicons name="home" size={14} color={colors.primaryTeal} />
          </View>
          <Label style={styles.pointLabel} numberOfLines={1}>
            {origin}
          </Label>
        </View>

        {/* Dashed Connecting Polyline */}
        <View style={styles.dashedLineContainer}>
          <View style={styles.dashedLine} />
          <View style={styles.walkerIconWrap}>
            <Ionicons name="walk" size={16} color={colors.primaryBlue} />
          </View>
        </View>

        {/* Destination Pin */}
        <View style={styles.pointWrap}>
          <View style={styles.destCircle}>
            <Ionicons name="location" size={14} color={colors.surface} />
          </View>
          <Label style={styles.pointLabel} numberOfLines={1}>
            {destination}
          </Label>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  statsText: {
    fontWeight: '700',
    color: colors.primaryBlue,
  },
  routeTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  pointWrap: {
    alignItems: 'center',
    width: 90,
  },
  originCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryTealLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  destCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  pointLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  dashedLineContainer: {
    flex: 1,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
  dashedLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    borderTopWidth: 2,
    borderColor: colors.primaryBlue,
    borderStyle: 'dashed',
  },
  walkerIconWrap: {
    backgroundColor: colors.surface,
    paddingHorizontal: 6,
  },
});
