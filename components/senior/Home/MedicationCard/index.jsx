/**
 * components/senior/Home/MedicationCard/index.jsx
 *
 * Read-only medication card for the Senior Home screen.
 * The senior can ONLY:
 *   - View the medication
 *   - Mark it as Taken
 *   - Snooze 10 minutes (UI mock only)
 *
 * The caregiver controls: adding, editing, deleting, scheduling.
 * This card is driven exclusively by medicationStore (caregiver-managed).
 */

import React, { useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';
import { useMedicationStore } from '@/store';

const PRIORITY_COLOR = {
  High:   colors.error,
  Normal: colors.primaryBlue,
  Low:    colors.textSecondary,
};

const FOOD_ICON = {
  'Before Food':    'restaurant-outline',
  'After Food':     'restaurant',
  'With Water':     'water-outline',
  'With Milk':      'nutrition-outline',
  'No Restriction': 'checkmark-circle-outline',
};

// "8:00 PM" -> minutes since midnight
function slotMinutes(t) {
  const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(t || '');
  if (!m) return null;
  return ((+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + +m[2];
}

export default function MedicationCard({ medication, timeSlot, style }) {
  const markDoseTaken = useMedicationStore((s) => s.markDoseTaken);
  const [snoozed, setSnoozed] = useState(false);
  const taken = medication.takenToday[timeSlot];
  const priorityColor = PRIORITY_COLOR[medication.priority] || colors.primaryBlue;

  const handleMarkTaken = () => {
    markDoseTaken(medication.id, timeSlot);
  };

  const handleSnooze = () => {
    setSnoozed(true);
    // Future: schedule a local notification 10 min later
  };

  if (taken) {
    return (
      <View style={[styles.cardTaken, style]}>
        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
        <View style={styles.takenInfo}>
          <Body style={styles.takenName}>{medication.name}</Body>
          <Caption color={colors.success}>Taken at {timeSlot} ✓</Caption>
        </View>
      </View>
    );
  }

  // More than an hour past the dose time and not taken: say so plainly instead of "Due at".
  const now = new Date();
  const slot = slotMinutes(timeSlot);
  const isMissed = slot !== null && now.getHours() * 60 + now.getMinutes() > slot + 60;

  return (
    <View style={[styles.card, { borderLeftColor: priorityColor }, style]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: `${priorityColor}15` }]}>
          <Ionicons name="medkit" size={22} color={priorityColor} />
        </View>
        <View style={styles.headerText}>
          <Label style={[styles.timeLabel, isMissed && { color: colors.warning }]}>
            {isMissed ? `Missed at ${timeSlot}` : `Due at ${timeSlot}`}
          </Label>
          <Title style={styles.medName}>{medication.name}</Title>
          <Body style={styles.dosage} color={colors.textSecondary}>
            {medication.dosage} {medication.form}
          </Body>
        </View>
      </View>

      {/* Instructions */}
      {medication.instructions && (
        <View style={styles.instructionRow}>
          <Ionicons
            name={FOOD_ICON[medication.foodInstruction] || 'information-circle-outline'}
            size={14}
            color={colors.textSecondary}
          />
          <Caption style={styles.instructionText} color={colors.textSecondary}>
            {medication.instructions}
          </Caption>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actionsRow}>
        <Pressable
          style={({ pressed }) => [styles.markTakenBtn, pressed && styles.markTakenBtnPressed]}
          onPress={handleMarkTaken}
          accessibilityRole="button"
          accessibilityLabel={`Mark ${medication.name} as taken`}
        >
          <Ionicons name="checkmark-circle" size={20} color="#fff" />
          <Label style={styles.markTakenText}>Mark as Taken</Label>
        </Pressable>

        {!snoozed && (
          <Pressable
            style={({ pressed }) => [styles.snoozeBtn, pressed && { opacity: 0.7 }]}
            onPress={handleSnooze}
            accessibilityRole="button"
            accessibilityLabel="Snooze reminder 10 minutes"
          >
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Caption style={styles.snoozeText}>10 min</Caption>
          </Pressable>
        )}
        {snoozed && (
          <View style={styles.snoozedBadge}>
            <Caption style={styles.snoozedText}>Snoozed</Caption>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.divider,
    borderLeftWidth: 4, ...shadows.sm,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  iconWrap: {
    width: 46, height: 46, borderRadius: radius.md,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.md,
  },
  headerText: { flex: 1 },
  timeLabel: {
    textTransform: 'uppercase', letterSpacing: 0.6,
    fontWeight: '800', fontSize: 10, color: colors.primaryBlue, marginBottom: 2,
  },
  medName: { fontSize: 18, fontWeight: '800' },
  dosage: { fontSize: 13, marginTop: 1 },
  instructionRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    backgroundColor: colors.background, borderRadius: radius.md,
    padding: spacing.sm, marginBottom: spacing.md,
  },
  instructionText: { flex: 1, fontSize: 13 },
  actionsRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  markTakenBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.xs, backgroundColor: colors.primaryBlue,
    borderRadius: radius.full, paddingVertical: spacing.md,
  },
  markTakenBtnPressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  markTakenText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  snoozeBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: spacing.md, paddingVertical: spacing.md,
    borderRadius: radius.full, borderWidth: 1.5, borderColor: colors.divider,
    backgroundColor: colors.surface,
  },
  snoozeText: { fontWeight: '700', color: colors.textSecondary, fontSize: 12 },
  snoozedBadge: {
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: radius.full, backgroundColor: colors.warningLight,
  },
  snoozedText: { color: colors.warning, fontWeight: '800', fontSize: 12 },
  cardTaken: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: colors.successLight, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: `${colors.success}30`,
  },
  takenInfo: { flex: 1 },
  takenName: { fontWeight: '700', fontSize: 15 },
});
