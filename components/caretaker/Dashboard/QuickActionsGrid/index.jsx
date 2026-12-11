/**
 * components/caretaker/Dashboard/QuickActionsGrid/index.jsx
 *
 * Quick action shortcut grid for the Caregiver Dashboard.
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Label } from '@/components/typography';

import { useConnectionStore } from '@/store';

export default function QuickActionsGrid({ onActionPress, style, seniorName: nameProp }) {
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const seniorName = nameProp || (connectedSeniors.length > 0 ? connectedSeniors[0].senior_name.split(' ')[0] : 'Senior');

  const ACTIONS = [
    { key: 'call',     label: `Call ${seniorName}`,    icon: 'call',           color: colors.success,     bg: colors.successLight  },
    { key: 'sos',      label: 'Call Ambulance',  icon: 'medical',        color: colors.error,       bg: colors.errorLight    },
    { key: 'med',      label: 'Medications',     icon: 'medkit',         color: colors.primaryBlue, bg: colors.primaryBlueLight },
    { key: 'location', label: 'Live Location',   icon: 'location',       color: colors.primaryTeal, bg: colors.primaryTealLight },
  ];
  return (
    <View style={[styles.grid, style]}>
      {ACTIONS.map((action) => (
        <Pressable
          key={action.key}
          style={({ pressed }) => [
            styles.tile,
            pressed && styles.tilePressed,
          ]}
          onPress={() => onActionPress?.(action.key)}
          accessibilityRole="button"
          accessibilityLabel={action.label}
        >
          <View style={[styles.iconCircle, { backgroundColor: action.bg }]}>
            <Ionicons name={action.icon} size={24} color={action.color} />
          </View>
          <Label style={styles.tileLabel}>{action.label}</Label>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  tile: {
    width: '47%', alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.surface, borderRadius: radius.xl,
    paddingVertical: spacing.lg, borderWidth: 1, borderColor: colors.divider,
    ...shadows.sm,
  },
  tilePressed: { opacity: 0.82, transform: [{ scale: 0.97 }] },
  iconCircle: {
    width: 52, height: 52, borderRadius: 26,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tileLabel: { fontSize: 13, fontWeight: '700', textAlign: 'center', color: colors.textPrimary },
});
