/**
 * components/caretaker/Dashboard/SeniorStatusCard/index.jsx
 *
 * Live senior status overview card for the Caregiver Dashboard.
 * Color-coded status: safe (green), warning (amber), sos (red).
 * Future: driven by BLE/Supabase real-time.
 */

import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

const STATUS_CONFIG = {
  safe:    { color: colors.success,  bg: colors.successLight,  icon: 'shield-checkmark', label: 'Safe & Well' },
  warning: { color: colors.warning,  bg: colors.warningLight,  icon: 'warning',          label: 'Needs Attention' },
  sos:     { color: colors.error,    bg: colors.errorLight,    icon: 'alert-circle',     label: 'SOS Active' },
};

export default function SeniorStatusCard({ senior, style }) {
  const config = STATUS_CONFIG[senior?.status || 'safe'];
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const isCritical = senior?.status === 'sos' || senior?.status === 'warning';
    if (isCritical) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.08, duration: 700, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
        ])
      );
      loop.start();
      return () => loop.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [senior?.status, pulseAnim]);

  if (!senior) {
    return (
      <View style={[styles.card, { alignItems: 'center', paddingVertical: spacing.xl, borderColor: colors.divider }]}>
        <Ionicons name="people-outline" size={48} color={colors.textSecondary} style={{ marginBottom: spacing.sm }} />
        <Title style={{ color: colors.textSecondary }}>No senior connected</Title>
        <Body color={colors.textSecondary} style={{ textAlign: 'center', marginTop: spacing.xs }}>
          Ask your loved one for their WearCare ID, then connect.
        </Body>
      </View>
    );
  }

  return (
    <Animated.View
      style={[
        styles.card,
        { borderColor: `${config.color}40` },
        style,
        senior?.status !== 'safe' && { transform: [{ scale: pulseAnim }] },
      ]}
    >
      {/* Status icon + badge */}
      <View style={styles.topRow}>
        <View style={[styles.iconCircle, { backgroundColor: config.bg }]}>
          <Ionicons name={config.icon} size={28} color={config.color} />
        </View>
        <View style={styles.titleWrap}>
          <Label style={[styles.statusBadge, { color: config.color }]}>
            {config.label}
          </Label>
          <Title style={styles.seniorName}>{senior.senior_name}</Title>
          <Caption style={styles.lastSeen} color={colors.textSecondary}>
            Last seen: {senior?.lastSeen || '2 min ago'}
          </Caption>
        </View>
      </View>

      {/* Status chips */}
      <View style={styles.chipsRow}>
        <StatusChip
          icon={senior?.deviceConnected ? 'watch' : 'watch-outline'}
          label={senior?.deviceConnected ? 'Watch Connected' : 'Watch Offline'}
          color={senior?.deviceConnected ? colors.success : colors.error}
        />
        <StatusChip
          icon="battery-charging"
          label={`${senior?.batteryLevel ?? 84}% Battery`}
          color={(senior?.batteryLevel ?? 84) > 20 ? colors.primaryTeal : colors.error}
        />
        <StatusChip
          icon="walk"
          label={senior?.activity || 'At Home'}
          color={colors.primaryBlue}
        />
      </View>
    </Animated.View>
  );
}

function StatusChip({ icon, label, color }) {
  return (
    <View style={[styles.chip, { backgroundColor: `${color}15` }]}>
      <Ionicons name={icon} size={13} color={color} />
      <Body style={[styles.chipText, { color }]}>{label}</Body>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    ...shadows.md,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  iconCircle: {
    width: 60, height: 60, borderRadius: 30,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.md,
  },
  titleWrap: { flex: 1 },
  statusBadge: {
    textTransform: 'uppercase', letterSpacing: 0.8,
    fontWeight: '800', fontSize: 11, marginBottom: 2,
  },
  seniorName: { fontSize: 20, fontWeight: '800' },
  lastSeen: { fontSize: 12, marginTop: 2 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.sm, paddingVertical: 5,
    borderRadius: radius.full, gap: 4,
  },
  chipText: { fontSize: 12, fontWeight: '700' },
});
