/**
 * components/caretaker/SafeZone/SafeZoneCard/index.jsx
 *
 * Safe zone list card for caregiver. Shows name, type, radius.
 * Future: will show map preview with actual GPS boundary.
 */

import React from 'react';
import { View, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Caption } from '@/components/typography';
import { useConnectionStore } from '@/store';
import { useCaregiverStore } from '@/store';

const TYPE_CONFIG = {
  home:     { icon: 'home',          label: 'Home',     color: colors.primaryBlue  },
  hospital: { icon: 'medical',       label: 'Hospital', color: colors.success      },
  family:   { icon: 'people',        label: 'Family',   color: colors.primaryTeal  },
  custom:   { icon: 'location',      label: 'Custom',   color: colors.warning      },
};

export default function SafeZoneCard({ zone, onEdit, style }) {
  const deleteSafeZone = useCaregiverStore((s) => s.deleteSafeZone);
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const seniorName = connectedSeniors.length > 0 ? connectedSeniors[0].senior_name.split(' ')[0] : 'your senior';
  
  const config = TYPE_CONFIG[zone.type] || TYPE_CONFIG.custom;

  const handleDelete = () => {
    Alert.alert(
      'Delete Safe Zone',
      `Remove "${zone.name}" from ${seniorName}'s safe zones?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteSafeZone(zone.id) },
      ]
    );
  };

  return (
    <View style={[styles.card, style]}>
      <View style={[styles.iconCircle, { backgroundColor: `${config.color}15` }]}>
        <Ionicons name={config.icon} size={22} color={config.color} />
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Title style={styles.zoneName}>{zone.name}</Title>
          <View style={[styles.typeBadge, { backgroundColor: `${config.color}18` }]}>
            <Caption style={[styles.typeText, { color: config.color }]}>{config.label}</Caption>
          </View>
        </View>
        <Body style={styles.address} color={colors.textSecondary} numberOfLines={1}>
          {zone.address}
        </Body>
        <Caption color={colors.textSecondary}>
          Radius: {zone.radiusMeters}m
        </Caption>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.6 }]}
          onPress={() => onEdit?.(zone)}
          hitSlop={8}
        >
          <Ionicons name="create-outline" size={20} color={colors.primaryBlue} />
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.6 }]}
          onPress={handleDelete}
          hitSlop={8}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  iconCircle: {
    width: 48, height: 48, borderRadius: 24,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.md,
  },
  content: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: 3 },
  zoneName: { fontSize: 16, fontWeight: '800', flex: 1 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  typeText: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  address: { fontSize: 13, marginBottom: 2 },
  actions: { flexDirection: 'row', gap: spacing.sm, marginLeft: spacing.sm },
  iconBtn: { padding: 4 },
});
