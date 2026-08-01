/**
 * components/caretaker/Medication/MedicationScheduleCard/index.jsx
 *
 * Daily schedule overview card for medication compliance.
 * Shows morning, afternoon, and evening medication clusters with taken state.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

const PERIODS = [
  { key: 'morning',   label: 'Morning',   hourRange: [5, 11],  icon: 'sunny-outline',  color: colors.warning      },
  { key: 'afternoon', label: 'Afternoon', hourRange: [12, 17], icon: 'partly-sunny-outline', color: colors.primaryBlue  },
  { key: 'evening',   label: 'Evening',   hourRange: [18, 23], icon: 'moon-outline',   color: colors.primaryTeal  },
];

function parseHour(timeStr) {
  const [time, period] = timeStr.split(' ');
  const [h] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) return h + 12;
  if (period === 'AM' && h === 12) return 0;
  return h;
}

function MedRow({ med, timeSlot }) {
  const taken = med.takenToday[timeSlot];
  return (
    <View style={[styles.medRow, taken && styles.medRowTaken]}>
      <Ionicons
        name={taken ? 'checkmark-circle' : 'ellipse-outline'}
        size={18}
        color={taken ? colors.success : colors.disabled}
      />
      <View style={styles.medInfo}>
        <Body style={styles.medName}>{med.name}</Body>
        <Caption style={styles.medDetail} color={colors.textSecondary}>
          {med.dosage} {med.form} • {timeSlot}
        </Caption>
      </View>
      {taken && (
        <View style={styles.takenBadge}>
          <Caption style={styles.takenText}>Taken</Caption>
        </View>
      )}
    </View>
  );
}

export default function MedicationScheduleCard({ medications = [], style }) {
  const activeMeds = medications.filter((m) => m.status === 'active');

  return (
    <View style={[styles.card, style]}>
      <Label style={styles.cardTitle}>Today's Schedule</Label>

      {PERIODS.map((period) => {
        const rows = [];
        activeMeds.forEach((med) => {
          med.times.forEach((t) => {
            const h = parseHour(t);
            if (h >= period.hourRange[0] && h <= period.hourRange[1]) {
              rows.push({ med, timeSlot: t });
            }
          });
        });

        if (rows.length === 0) return null;

        const allTaken = rows.every((r) => r.med.takenToday[r.timeSlot]);
        const takenCount = rows.filter((r) => r.med.takenToday[r.timeSlot]).length;

        return (
          <View key={period.key} style={styles.period}>
            <View style={styles.periodHeader}>
              <Ionicons name={period.icon} size={14} color={period.color} />
              <Title style={[styles.periodLabel, { color: period.color }]}>
                {period.label}
              </Title>
              <Caption style={styles.periodCount} color={colors.textSecondary}>
                {takenCount}/{rows.length}
              </Caption>
              {allTaken && (
                <View style={styles.allDoneBadge}>
                  <Caption style={styles.allDoneText}>✓ Done</Caption>
                </View>
              )}
            </View>
            {rows.map(({ med, timeSlot }) => (
              <MedRow key={`${med.id}_${timeSlot}`} med={med} timeSlot={timeSlot} />
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.lg, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  cardTitle: {
    textTransform: 'uppercase', letterSpacing: 0.8,
    fontWeight: '800', fontSize: 11, color: colors.primaryBlue,
    marginBottom: spacing.md,
  },
  period: { marginBottom: spacing.md },
  periodHeader: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  periodLabel: { fontSize: 14, fontWeight: '700', flex: 1 },
  periodCount: { fontSize: 11 },
  allDoneBadge: {
    backgroundColor: colors.successLight, paddingHorizontal: 8,
    paddingVertical: 2, borderRadius: radius.full,
  },
  allDoneText: { color: colors.success, fontWeight: '800', fontSize: 10 },
  medRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    paddingVertical: spacing.sm, paddingHorizontal: spacing.sm,
    borderRadius: radius.md, marginBottom: 4,
    backgroundColor: colors.background,
  },
  medRowTaken: { backgroundColor: colors.successLight },
  medInfo: { flex: 1 },
  medName: { fontWeight: '700', fontSize: 14 },
  medDetail: { fontSize: 12 },
  takenBadge: {
    backgroundColor: `${colors.success}20`,
    paddingHorizontal: 8, paddingVertical: 2, borderRadius: radius.full,
  },
  takenText: { color: colors.success, fontWeight: '800', fontSize: 10 },
});
