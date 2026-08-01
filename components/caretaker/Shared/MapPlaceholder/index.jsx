/**
 * components/caretaker/Shared/MapPlaceholder/index.jsx
 *
 * Map placeholder card for caregiver Location screen.
 * Draws a mock map grid with senior's location.
 * 1:1 replaceable with MapView from react-native-maps.
 */

import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Body, Caption } from '@/components/typography';

export default function CaretakerMapPlaceholder({
  seniorName = 'Eleanor',
  address = '420 Elm Street, Greenwood',
  status = 'safe',
  style,
  height = 220,
}) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const statusColor = status === 'sos' ? colors.error : status === 'warning' ? colors.warning : colors.success;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.4, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <View style={[styles.wrapper, { height }, style]}>
      {/* Grid background */}
      <View style={styles.grid}>
        {[...Array(6)].map((_, i) => (
          <View key={`h${i}`} style={[styles.hLine, { top: `${(i + 1) * 14}%` }]} />
        ))}
        {[...Array(5)].map((_, i) => (
          <View key={`v${i}`} style={[styles.vLine, { left: `${(i + 1) * 18}%` }]} />
        ))}
      </View>

      {/* Road-like paths */}
      <View style={[styles.road, { top: '40%', width: '100%', height: 6 }]} />
      <View style={[styles.road, { left: '35%', top: 0, width: 6, height: '100%' }]} />

      {/* Senior location pin */}
      <View style={styles.pinContainer}>
        <Animated.View
          style={[
            styles.pingRing,
            { borderColor: statusColor, transform: [{ scale: pulseAnim }] },
          ]}
        />
        <View style={[styles.pin, { backgroundColor: statusColor }]}>
          <Ionicons name="person" size={14} color="#fff" />
        </View>
        <View style={[styles.pinLabel, { backgroundColor: statusColor }]}>
          <Caption style={styles.pinLabelText}>{seniorName}</Caption>
        </View>
      </View>

      {/* GPS overlay banner */}
      <View style={styles.overlay}>
        <Ionicons name="location" size={14} color={colors.primaryBlue} />
        <Body style={styles.overlayText}>{address}</Body>
      </View>

      {/* Map placeholder notice */}
      <View style={styles.mapNotice}>
        <Caption style={styles.noticeText}>📍 Live map — GPS integration coming soon</Caption>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#E8F2E8', borderRadius: radius.xl,
    overflow: 'hidden', marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
    position: 'relative',
  },
  grid: { ...StyleSheet.absoluteFillObject },
  hLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.6)' },
  vLine: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(255,255,255,0.6)' },
  road: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.85)' },
  pinContainer: {
    position: 'absolute', top: '35%', left: '30%',
    alignItems: 'center',
  },
  pingRing: {
    position: 'absolute', width: 40, height: 40,
    borderRadius: 20, borderWidth: 2,
    opacity: 0.5,
  },
  pin: {
    width: 32, height: 32, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    ...shadows.md,
  },
  pinLabel: {
    marginTop: 4, paddingHorizontal: 8, paddingVertical: 2,
    borderRadius: radius.full,
  },
  pinLabelText: { color: '#fff', fontWeight: '800', fontSize: 11 },
  overlay: {
    position: 'absolute', bottom: 36, left: spacing.md, right: spacing.md,
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: radius.md, paddingVertical: 6, paddingHorizontal: 10,
    ...shadows.sm,
  },
  overlayText: { fontSize: 12, fontWeight: '600', color: colors.textPrimary, flex: 1 },
  mapNotice: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingVertical: 5, alignItems: 'center',
  },
  noticeText: { fontSize: 10, color: colors.textSecondary },
});
