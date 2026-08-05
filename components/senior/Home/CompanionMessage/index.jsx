/**
 * components/senior/Home/CompanionMessage/index.jsx
 *
 * Supportive, reassuring companion text card for Senior Home.
 * Rotates through a bank of warm companion messages on each render.
 * Color-coded by message type: normal (teal), caution (warning), success (green).
 */

import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Body, Label } from '@/components/typography';
import { useConnectionStore } from '@/store';

const getMessageBank = (caregiverName) => [
  {
    icon: 'shield-checkmark',
    label: 'All Clear',
    message: `Everything looks good today. Your watch is connected and ${caregiverName} can see your location.`,
    color: colors.primaryTeal,
    bg: colors.primaryTealLight,
  },
  {
    icon: 'sunny',
    label: 'Ready for Today',
    message: "You have one destination planned. Let's begin whenever you're ready.",
    color: colors.primaryBlue,
    bg: colors.primaryBlueLight,
  },
  {
    icon: 'heart',
    label: 'Feeling Good',
    message: 'Your heart rate is normal and blood pressure is stable. Have a wonderful day!',
    color: colors.success,
    bg: `${colors.success}15`,
  },
  {
    icon: 'star',
    label: "You're Doing Great",
    message: `All medications taken. Safe zone active. ${caregiverName} will be notified if you need help.`,
    color: colors.primaryTeal,
    bg: colors.primaryTealLight,
  },
];

export default function CompanionMessage({
  messageIndex,
  statusLabel,
  message,
  style,
}) {
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';

  const bank = useMemo(() => getMessageBank(caregiverName), [caregiverName]);

  const config = useMemo(() => {
    // If specific index requested
    if (messageIndex !== undefined && bank[messageIndex]) {
      return bank[messageIndex];
    }
    // Otherwise random from bank
    return bank[Math.floor(Math.random() * bank.length)];
  }, [messageIndex, bank]);

  const displayLabel = statusLabel || config.label;
  const displayMessage = message || config.message;

  return (
    <View
      style={[styles.card, { backgroundColor: config.bg, borderColor: `${config.color}30` }, style]}
      accessibilityRole="summary"
      accessibilityLabel={`Companion status: ${displayLabel}. ${displayMessage}`}
    >
      <View style={[styles.iconWrap, { backgroundColor: colors.surface }]}>
        <Ionicons name={config.icon} size={26} color={config.color} />
      </View>

      <View style={styles.textWrap}>
        <Label style={[styles.statusLabel, { color: config.color }]}>
          {displayLabel}
        </Label>
        <Body style={styles.messageText}>{displayMessage}</Body>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1.5,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
    flexShrink: 0,
  },
  textWrap: {
    flex: 1,
  },
  statusLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 3,
    fontWeight: '800',
    fontSize: 11,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
    color: colors.textPrimary,
  },
});
