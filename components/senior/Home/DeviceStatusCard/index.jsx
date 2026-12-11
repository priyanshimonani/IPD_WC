/**
 * app/(senior)/components/Home/DeviceStatusCard/index.jsx
 *
 * WearCare Watch device status indicator for Senior Home.
 * Displays connection status, battery percentage, and last sync time.
 *
 * SMOOTH UI UPGRADE:
 *   - Animated breathing pulse on connection status indicator dot
 *   - Refined border and elevation shadow
 */

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Body, Caption, Label } from '@/components/typography';

export default function DeviceStatusCard({
  deviceName = 'WearCare Companion Watch',
  batteryLevel = 84,
  isConnected = true,
  lastSynced = 'Just now',
  style,
}) {
  const statusColor = isConnected ? colors.success : colors.warning;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.5,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <View style={[styles.card, style]}>
      <View style={styles.iconWrap}>
        <Ionicons
          name="watch"
          size={26}
          color={isConnected ? colors.primaryBlue : colors.textSecondary}
        />
      </View>

      <View style={styles.textWrap}>
        <View style={styles.topRow}>
          <Label style={styles.deviceName}>{deviceName}</Label>
          <View style={styles.badgeRow}>
            <Animated.View
              style={[
                styles.dot,
                { backgroundColor: statusColor, transform: [{ scale: pulseAnim }] },
              ]}
            />
            <Caption style={[styles.statusText, { color: statusColor }]}>
              {isConnected ? 'Connected' : 'Not connected'}
            </Caption>
          </View>
        </View>

        <View style={styles.bottomRow}>
          {isConnected ? (
          <>
          <View style={styles.batteryRow}>
            <Ionicons
              name={batteryLevel > 20 ? 'battery-charging' : 'battery-dead'}
              size={16}
              color={colors.textSecondary}
              style={styles.batteryIcon}
            />
            <Body style={styles.batteryText}>{batteryLevel}% Battery</Body>
          </View>
          <Caption style={styles.syncText}>Synced {lastSynced}</Caption>
          </>
          ) : (
            <Body style={styles.batteryText}>Tap here to connect your watch</Body>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    ...shadows.sm,
  },
  iconWrap: {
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  deviceName: {
    fontSize: 15,
    fontWeight: '700',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 6,
  },
  statusText: {
    fontWeight: '700',
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  batteryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batteryIcon: {
    marginRight: 5,
  },
  batteryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  syncText: {
    fontSize: 12,
  },
});
