/**
 * components/senior/Journey/MapContainer/index.jsx
 *
 * Beautiful placeholder map illustration for WearCare Journey screen.
 * Simulates a warm neighborhood route map with:
 *   - Street grid backdrop
 *   - Dashed route line from current location to destination
 *   - Start marker (blue circle) and Destination marker (red pin)
 *   - ETA + distance overlay badges
 *
 * Designed so the <View> can be swapped 1:1 with a Google Maps <MapView>
 * when GPS integration arrives. No external SDKs required.
 */

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Label, Caption } from '@/components/typography';
import RealMap from '@/components/ui/RealMap';
import { DEMO_HOME, toDemoPoint } from '@/utils/demoLocation';

export default function MapContainer({
  height = 220,
  destinationName = 'Lokhandwala Health Clinic',
  eta = '12 min',
  distance = '0.8 km',
  destination = null,
  style,
}) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.4, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  return (
    <View style={[styles.container, { height }, style]}>
      {/* Real walking route, locked so it reads like a picture */}
      <RealMap
        accessibilityLabel={`Route map to ${destinationName}`}
        markers={[
          { ...DEMO_HOME, color: colors.primaryBlue, label: 'You', icon: 'person', pulse: true },
          ...(destination ? [{ ...toDemoPoint(destination), color: '#D92D20', icon: 'pin' }] : []),
        ]}
        route={destination ? { from: DEMO_HOME, to: toDemoPoint(destination), color: colors.primaryBlue } : null}
        zoom={16}
      />

      {/* Top overlay badge: destination name */}
      <View style={styles.topBadge}>
        <Ionicons name="map-outline" size={13} color={colors.primaryBlue} />
        <Label style={styles.badgeText} numberOfLines={1}>
          {destinationName}
        </Label>
      </View>

      {/* Bottom overlay: ETA + Distance */}
      <View style={styles.bottomBar}>
        <View style={styles.statChip}>
          <Ionicons name="time-outline" size={13} color={colors.primaryTeal} />
          <Caption style={styles.statText}>{eta}</Caption>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statChip}>
          <Ionicons name="walk-outline" size={13} color={colors.primaryTeal} />
          <Caption style={styles.statText}>{distance}</Caption>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#EDF2F7',
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
  },
  road: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
  },
  roadH: {
    width: '100%',
    height: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#D8E2EE',
  },
  roadV: {
    height: '100%',
    width: 16,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#D8E2EE',
  },
  park: {
    position: 'absolute',
    backgroundColor: '#C8E6C9',
    borderRadius: radius.sm,
  },
  routeWrapper: {
    position: 'absolute',
    left: '22%',
    top: '45%',
    right: '20%',
    height: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  routeDash: {
    flex: 1,
    height: 3,
    backgroundColor: colors.primaryBlue,
    borderRadius: 2,
    marginHorizontal: 2,
  },
  startMarkerWrap: {
    position: 'absolute',
    left: '18%',
    top: '38%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  startPulse: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${colors.primaryBlue}25`,
  },
  startDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primaryBlue,
    borderWidth: 2.5,
    borderColor: '#fff',
  },
  destMarkerWrap: {
    position: 'absolute',
    right: '16%',
    top: '26%',
    alignItems: 'center',
  },
  destPin: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  destStem: {
    width: 3,
    height: 8,
    backgroundColor: colors.error,
    borderRadius: 2,
  },
  topBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
    elevation: 3,
    maxWidth: '70%',
    gap: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontWeight: '700',
    color: colors.textPrimary,
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 14,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.sm,
  },
  futureBadge: {
    marginLeft: 'auto',
    backgroundColor: colors.primaryBlueLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  futureText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primaryBlue,
  },
});
