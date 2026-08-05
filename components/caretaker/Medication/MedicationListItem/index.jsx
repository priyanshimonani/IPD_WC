/**
 * components/caretaker/Medication/MedicationListItem/index.jsx
 *
 * Single medication row for the caregiver medication management list.
 * Shows: name, dosage, times, status, taken state.
 * Actions: Edit, Pause/Resume, Duplicate, Delete.
 */

import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';
import { useMedicationStore, useConnectionStore } from '@/store';

const PRIORITY_COLOR = {
  High:   colors.error,
  Normal: colors.primaryBlue,
  Low:    colors.textSecondary,
};

const STATUS_CONFIG = {
  active:  { label: 'Active',  color: colors.success,      icon: 'checkmark-circle' },
  paused:  { label: 'Paused',  color: colors.warning,      icon: 'pause-circle'     },
  completed: { label: 'Done',  color: colors.textSecondary, icon: 'checkmark-done-circle' },
};

export default function MedicationListItem({ medication, onEdit, style }) {
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const seniorName = connectedSeniors.length > 0 ? connectedSeniors[0].senior_name.split(' ')[0] : 'your senior';
  
  const setMedicationStatus = useMedicationStore((s) => s.setMedicationStatus);
  const deleteMedication = useMedicationStore((s) => s.deleteMedication);
  const duplicateMedication = useMedicationStore((s) => s.duplicateMedication);

  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[medication.status] || STATUS_CONFIG.active;
  const priorityColor = PRIORITY_COLOR[medication.priority] || colors.textSecondary;

  const takenCount = medication.times.filter((t) => medication.takenToday[t]).length;

  const handleDelete = () => {
    Alert.alert(
      'Delete Medication',
      `Remove ${medication.name} from ${seniorName}'s schedule?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteMedication(medication.id) },
      ]
    );
  };

  const handlePauseResume = () => {
    const newStatus = medication.status === 'active' ? 'paused' : 'active';
    setMedicationStatus(medication.id, newStatus);
  };

  return (
    <View style={[styles.card, style, medication.status === 'paused' && styles.cardPaused]}>
      {/* Main row */}
      <Pressable style={styles.mainRow} onPress={() => setExpanded((v) => !v)}>
        {/* Priority indicator */}
        <View style={[styles.priorityBar, { backgroundColor: priorityColor }]} />

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.topLine}>
            <Title style={styles.medName}>{medication.name}</Title>
            <View style={[styles.statusBadge, { backgroundColor: `${status.color}18` }]}>
              <Ionicons name={status.icon} size={11} color={status.color} />
              <Caption style={[styles.statusText, { color: status.color }]}>
                {status.label}
              </Caption>
            </View>
          </View>

          <Body style={styles.dosage} color={colors.textSecondary}>
            {medication.dosage} {medication.form} • {medication.frequency}
          </Body>

          <View style={styles.timesRow}>
            {medication.times.map((t) => (
              <View
                key={t}
                style={[
                  styles.timePill,
                  medication.takenToday[t] && styles.timePillTaken,
                ]}
              >
                <Ionicons
                  name={medication.takenToday[t] ? 'checkmark-circle' : 'time-outline'}
                  size={11}
                  color={medication.takenToday[t] ? colors.success : colors.textSecondary}
                />
                <Caption style={[styles.timeText, medication.takenToday[t] && styles.timeTextTaken]}>
                  {t}
                </Caption>
              </View>
            ))}
            <Caption style={styles.takenSummary} color={colors.textSecondary}>
              {takenCount}/{medication.times.length} taken
            </Caption>
          </View>
        </View>

        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={colors.textSecondary}
        />
      </Pressable>

      {/* Expanded actions */}
      {expanded && (
        <View style={styles.actionsRow}>
          <ActionBtn icon="create-outline" label="Edit" color={colors.primaryBlue}
            onPress={() => onEdit?.(medication)} />
          <ActionBtn
            icon={medication.status === 'active' ? 'pause-circle-outline' : 'play-circle-outline'}
            label={medication.status === 'active' ? 'Pause' : 'Resume'}
            color={colors.warning}
            onPress={handlePauseResume}
          />
          <ActionBtn icon="copy-outline" label="Duplicate" color={colors.primaryTeal}
            onPress={() => duplicateMedication(medication.id)} />
          <ActionBtn icon="trash-outline" label="Delete" color={colors.error}
            onPress={handleDelete} />
        </View>
      )}
    </View>
  );
}

function ActionBtn({ icon, label, color, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.actionBtn, pressed && styles.actionBtnPressed]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Ionicons name={icon} size={18} color={color} />
      <Label style={[styles.actionLabel, { color }]}>{label}</Label>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    marginBottom: spacing.sm, overflow: 'hidden',
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  cardPaused: { opacity: 0.7 },
  mainRow: { flexDirection: 'row', alignItems: 'center', padding: spacing.md },
  priorityBar: { width: 4, borderRadius: 2, alignSelf: 'stretch', marginRight: spacing.md },
  content: { flex: 1 },
  topLine: { flexDirection: 'row', alignItems: 'center', marginBottom: 3 },
  medName: { fontSize: 16, fontWeight: '800', flex: 1 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.full,
  },
  statusText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  dosage: { fontSize: 13, marginBottom: spacing.xs },
  timesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, alignItems: 'center' },
  timePill: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.full,
    backgroundColor: colors.background, borderWidth: 1, borderColor: colors.divider,
  },
  timePillTaken: { backgroundColor: colors.successLight, borderColor: `${colors.success}30` },
  timeText: { fontSize: 11, fontWeight: '600', color: colors.textSecondary },
  timeTextTaken: { color: colors.success, fontWeight: '700' },
  takenSummary: { fontSize: 11, marginLeft: 'auto' },
  actionsRow: {
    flexDirection: 'row',
    borderTopWidth: 1, borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  actionBtn: { flex: 1, alignItems: 'center', paddingVertical: spacing.md, gap: 3 },
  actionBtnPressed: { opacity: 0.7 },
  actionLabel: { fontSize: 11, fontWeight: '700' },
});
