/**
 * components/caretaker/LinkedUsers/LinkedSeniorCard/index.jsx
 *
 * Senior profile card for the Linked Users screen.
 * Displays photo placeholder, name, status, device, battery, last seen.
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Caption } from '@/components/typography';

const STATUS_CONFIG = {
  safe:    { color: colors.success, icon: 'shield-checkmark', label: 'Safe' },
  warning: { color: colors.warning, icon: 'warning',          label: 'Attention' },
  sos:     { color: colors.error,   icon: 'alert-circle',     label: 'SOS' },
};

export default function LinkedSeniorCard({ senior, onPress, style }) {
  if (!senior) {
    return (
      <View style={[styles.card, { justifyContent: 'center', paddingVertical: spacing.xl }]}>
        <Ionicons name="person-outline" size={32} color={colors.textSecondary} style={{ alignSelf: 'center', marginBottom: spacing.xs }} />
        <Body color={colors.textSecondary} style={{ textAlign: 'center' }}>No senior connected</Body>
      </View>
    );
  }

  const status = STATUS_CONFIG[senior.status || 'safe'];

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed, style]}
      onPress={() => onPress?.(senior)}
      accessibilityRole="button"
    >
      {/* Avatar placeholder */}
      <View style={styles.avatar}>
        <Ionicons name="person" size={30} color={colors.primaryBlue} />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Title style={styles.name}>{senior.senior_name}</Title>
          <View style={[styles.statusBadge, { backgroundColor: `${status.color}18` }]}>
            <Ionicons name={status.icon} size={12} color={status.color} />
            <Caption style={[styles.statusText, { color: status.color }]}>{status.label}</Caption>
          </View>
        </View>
        <Body style={styles.relationship} color={colors.textSecondary}>
          {senior?.relationship} • Age {senior?.age}
        </Body>
        <View style={styles.chipsRow}>
          <InfoChip icon="watch" label={senior?.deviceConnected ? 'Connected' : 'Offline'}
            color={senior?.deviceConnected ? colors.success : colors.error} />
          <InfoChip icon="battery-charging" label={`${senior?.batteryLevel}%`}
            color={(senior?.batteryLevel ?? 100) > 20 ? colors.primaryTeal : colors.error} />
          <InfoChip icon="time-outline" label={senior?.lastSeen} color={colors.textSecondary} />
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </Pressable>
  );
}

function InfoChip({ icon, label, color }) {
  return (
    <View style={[styles.chip, { backgroundColor: `${color}12` }]}>
      <Ionicons name={icon} size={11} color={color} />
      <Caption style={[styles.chipText, { color }]}>{label}</Caption>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  cardPressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
  avatar: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.md,
  },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: 3 },
  name: { fontSize: 18, fontWeight: '800', flex: 1 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full,
  },
  statusText: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  relationship: { fontSize: 13, marginBottom: spacing.xs },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.full,
  },
  chipText: { fontSize: 11, fontWeight: '700' },
});
