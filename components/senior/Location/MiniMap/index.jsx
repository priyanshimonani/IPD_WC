/**
 * app/(senior)/components/Location/MiniMap/index.jsx
 *
 * Custom React Native UI Map Illustration for WearCare Location screen.
 * Simulates a warm, reassuring neighborhood map without requiring external
 * Google Maps/Mapbox SDKs or GPS permissions (Point 3 & acceptance criteria).
 *
 * Renders street grids, park green spaces, safe zone radius circle, and
 * the senior's animated pulsing LocationMarker.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '@/theme';
import { Label, Caption } from '@/components/typography';
import RealMap from '@/components/ui/RealMap';
import { DEMO_HOME } from '@/utils/demoLocation';

export default function MiniMap({
  height = 240,
  safeZoneName = 'Andheri West Safe Zone',
  address = 'Lotus Heights, Andheri West',
  isSafe = true,
  safeZoneRadius = 150,
  position = null, // where the senior is; defaults to home (centre of the ring)
  style,
}) {
  const zoneColor = isSafe ? colors.primaryTeal : colors.warning;

  return (
    <View
      style={[styles.container, { height }, style]}
      accessibilityRole="image"
      accessibilityLabel={`Map showing your location at ${address}. Inside ${safeZoneName}.`}
    >
      {/* Real map, locked: no pan or zoom, so it reads like a picture */}
      <RealMap
        accessibilityLabel={`Map showing you at ${address}`}
        markers={[
          // When away, also mark home so the senior can see which way it is
          ...(position ? [{ ...DEMO_HOME, color: colors.primaryTeal, label: 'Home', icon: 'dot' }] : []),
          { ...(position || DEMO_HOME), color: zoneColor, label: 'You are here', icon: 'person', pulse: true },
        ]}
        circles={[{ ...DEMO_HOME, radius: safeZoneRadius, color: zoneColor }]}
        variant="calm"
        zoom={17}
      />

      {/* Top Overlay Badge: Safe Zone Name */}
      <View style={styles.topBadge}>
        <View style={[styles.dot, { backgroundColor: zoneColor }]} />
        <Label style={styles.badgeText}>{safeZoneName}</Label>
      </View>

      {/* Bottom Overlay Bar: Current Street Address */}
      <View style={styles.bottomBar}>
        <Caption style={styles.addressText} numberOfLines={1}>
          {address}
        </Caption>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#EAEFEF', // Soft map canvas tint
    borderRadius: radius.xl,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  gridCanvas: {
    ...StyleSheet.absoluteFillObject,
  },
  roadHorizontal: {
    position: 'absolute',
    width: '100%',
    height: 18,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#DDE5E5',
  },
  roadVertical: {
    position: 'absolute',
    height: '100%',
    width: 22,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#DDE5E5',
  },
  parkSpace: {
    position: 'absolute',
    backgroundColor: '#D6EADF', // Muted green park tint
    borderRadius: radius.sm,
  },
  safeZoneCircle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 2,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBadge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    elevation: 3,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  bottomBar: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    right: spacing.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    elevation: 3,
  },
  addressText: {
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
