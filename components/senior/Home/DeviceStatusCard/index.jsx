/**
 * app/(senior)/components/Home/DeviceStatusCard/index.jsx
 *
 * WearCare Watch device status indicator for Senior Home.
 * Displays connection status, battery percentage, and last sync time.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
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
  const statusColor = isConnected ? colors.success : colors.error;

  return (
    <View style={[styles.card, style]}>
      <View style={styles.iconWrap}>
        <Ionicons
          name="watch"
          size={24}
          color={isConnected ? colors.primaryBlue : colors.textSecondary}
        />
      </View>

      <View style={styles.textWrap}>
        <View style={styles.topRow}>
          <Label style={styles.deviceName}>{deviceName}</Label>
          <View style={styles.badgeRow}>
            <View style={[styles.dot, { backgroundColor: statusColor }]} />
            <Caption
              style={[styles.statusText, { color: statusColor }]}
            >
              {isConnected ? 'Connected' : 'Disconnected'}
            </Caption>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.batteryRow}>
            <Ionicons
              name={batteryLevel > 20 ? 'battery-charging' : 'battery-dead'}
              size={14}
              color={colors.textSecondary}
              style={styles.batteryIcon}
            />
            <Body style={styles.batteryText}>{batteryLevel}% Battery</Body>
          </View>
          <Caption style={styles.syncText}>Synced {lastSynced}</Caption>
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
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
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
    fontSize: 14,
    fontWeight: '700',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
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
    marginRight: 4,
  },
  batteryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  syncText: {
    fontSize: 12,
  },
});
