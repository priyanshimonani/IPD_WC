/**
 * app/(senior)/components/Shared/EmergencyBar/index.jsx
 *
 * Accessible Bottom Emergency Bar for Active Guidance Mode (Point 11).
 * Replaces the simple floating SOS button during active navigation
 * with three clear, high-contrast actions:
 *   [ SOS ]   [ Call Caregiver ]   [ Stop Journey ]
 */

import React from 'react';
import { View, Pressable, StyleSheet, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Label } from '@/components/typography';

export default function EmergencyBar({
  caregiverName = 'Caregiver',
  caregiverPhone = '+15550192831',
  onSOSPress,
  onStopJourney,
  style,
}) {
  const insets = useSafeAreaInsets();

  const handleCallCaregiver = () => {
    if (caregiverPhone) {
      Linking.openURL(`tel:${caregiverPhone}`).catch(() => {});
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, spacing.md) },
        style,
      ]}
      accessibilityRole="toolbar"
      accessibilityLabel="Emergency and journey controls"
    >
      {/* Button 1: Emergency SOS */}
      <Pressable
        onPress={onSOSPress}
        style={[styles.btn, styles.sosBtn]}
        accessibilityRole="button"
        accessibilityLabel="Emergency SOS button. Tap to alert caregiver immediately."
      >
        <Ionicons name="warning" size={20} color={colors.surface} />
        <Label style={styles.sosText}>SOS</Label>
      </Pressable>

      {/* Button 2: Call Primary Caregiver */}
      <Pressable
        onPress={handleCallCaregiver}
        style={[styles.btn, styles.callBtn]}
        accessibilityRole="button"
        accessibilityLabel={`Call ${caregiverName}`}
      >
        <Ionicons name="call" size={20} color={colors.primaryBlue} />
        <Label style={styles.callText}>Call {caregiverName}</Label>
      </Pressable>

      {/* Button 3: Stop Journey */}
      <Pressable
        onPress={onStopJourney}
        style={[styles.btn, styles.stopBtn]}
        accessibilityRole="button"
        accessibilityLabel="Stop active journey"
      >
        <Ionicons name="stop" size={20} color={colors.error} />
        <Label style={styles.stopText}>Stop Journey</Label>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.md,
    ...shadows.lg,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    minHeight: 48,
    flex: 1,
    marginHorizontal: 4,
  },
  sosBtn: {
    backgroundColor: colors.error,
  },
  sosText: {
    color: colors.surface,
    fontWeight: '800',
    marginLeft: 4,
    fontSize: 14,
  },
  callBtn: {
    backgroundColor: colors.primaryBlueLight,
    borderWidth: 1,
    borderColor: colors.primaryBlue,
  },
  callText: {
    color: colors.primaryBlue,
    fontWeight: '700',
    marginLeft: 4,
    fontSize: 13,
  },
  stopBtn: {
    backgroundColor: `${colors.error}15`,
    borderWidth: 1,
    borderColor: `${colors.error}40`,
  },
  stopText: {
    color: colors.error,
    fontWeight: '700',
    marginLeft: 4,
    fontSize: 13,
  },
});
