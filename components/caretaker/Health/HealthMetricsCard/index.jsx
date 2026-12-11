/**
 * components/caretaker/Health/HealthMetricsCard/index.jsx
 *
 * Full health vitals overview card for the Caregiver.
 * Displays heart rate, SpO₂, temperature, blood pressure, steps, battery.
 * Future: driven by BLE/ESP32 real-time data via Supabase.
 */

import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

function MetricTile({ icon, label, value, unit, status = 'normal' }) {
  const statusColor = status === 'normal' ? colors.success
    : status === 'elevated' ? colors.warning
    : colors.error;

  return (
    <View style={[styles.tile, { borderColor: `${statusColor}25` }]}>
      <View style={[styles.tileIcon, { backgroundColor: `${statusColor}15` }]}>
        <Ionicons name={icon} size={18} color={statusColor} />
      </View>
      <Caption style={styles.tileLabel}>{label}</Caption>
      <Title style={[styles.tileValue, { color: statusColor }]}>{value}</Title>
      <Caption style={styles.tileUnit} color={colors.textSecondary}>{unit}</Caption>
    </View>
  );
}

export default function HealthMetricsCard({ health, style }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const h = health || {};

  return (
    <View style={[styles.card, style]}>
      <View style={styles.header}>
        <Animated.View style={[styles.headerIcon, { transform: [{ scale: pulseAnim }] }]}>
          <Ionicons name="pulse" size={20} color={colors.primaryTeal} />
        </Animated.View>
        {/* flex: 1 lets the status line wrap instead of pushing past the card edge */}
        <View style={{ flex: 1, marginRight: spacing.sm }}>
          <Label style={styles.sectionLabel}>Health Summary</Label>
          <Body style={styles.overallStatus} color={colors.success}>
            {h.statusText || 'All vitals normal'}
          </Body>
        </View>
        <Caption style={[styles.lastSync, { alignSelf: 'flex-start' }]} color={colors.textSecondary} numberOfLines={1}>
          {h.lastSync || '2 min ago'}
        </Caption>
      </View>

      <View style={styles.grid}>
        <MetricTile icon="heart" label="Heart Rate" value={h.heartRate ?? 72} unit="bpm" status={h.heartRateStatus || 'normal'} />
        <MetricTile icon="water" label="SpO₂" value={h.spo2 ?? 97} unit="%" status={h.spo2Status || 'normal'} />
        <MetricTile icon="thermometer" label="Temp" value={h.temperature ?? 36.6} unit="°C" status={h.temperatureStatus || 'normal'} />
        <MetricTile icon="fitness" label="BP" value={h.bloodPressure ?? '120/80'} unit="mmHg" status={h.bloodPressureStatus || 'normal'} />
        <MetricTile icon="walk" label="Steps" value={h.steps ?? 2450} unit={`/ ${h.stepGoal ?? 5000}`} status="normal" />
        <MetricTile icon="battery-charging" label="Battery" value={h.batteryLevel ?? 84} unit="%" status={(h.batteryLevel ?? 84) > 20 ? 'normal' : 'elevated'} />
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
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  headerIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.primaryTealLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.sm,
  },
  sectionLabel: {
    textTransform: 'uppercase', letterSpacing: 0.6,
    fontWeight: '700', fontSize: 10, color: colors.primaryTeal,
  },
  overallStatus: { fontWeight: '700', fontSize: 13 },
  lastSync: { marginLeft: 'auto', fontSize: 11 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    width: '30%', flexGrow: 1, alignItems: 'center',
    backgroundColor: colors.background, borderRadius: radius.lg,
    padding: spacing.sm, borderWidth: 1,
  },
  tileIcon: {
    width: 32, height: 32, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center', marginBottom: 4,
  },
  tileLabel: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.3, marginBottom: 2 },
  tileValue: { fontSize: 18, fontWeight: '800' },
  tileUnit: { fontSize: 10 },
});
