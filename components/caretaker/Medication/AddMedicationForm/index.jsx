/**
 * components/caretaker/Medication/AddMedicationForm/index.jsx
 *
 * Complete add/edit medication form for caregivers.
 * All fields match the planned Supabase medications schema.
 * TimeSlotPicker allows adding unlimited reminder times.
 */

import React, { useState } from 'react';
import {
  View, TextInput, Pressable, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Title, Label, Caption } from '@/components/typography';
import { Button } from '@/components/ui';
import { useMedicationStore, useConnectionStore, useAuthStore } from '@/store';

const FREQUENCIES = ['Daily', 'Twice Daily', 'Three Times Daily', 'Weekly', 'As Needed'];
const FOOD_INSTRUCTIONS = ['Before Food', 'After Food', 'With Water', 'With Milk', 'No Restriction'];
const PRIORITIES = ['High', 'Normal', 'Low'];
const FORMS = ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Drops', 'Patch'];

function FormField({ label, children, required }) {
  return (
    <View style={styles.field}>
      <Label style={styles.fieldLabel}>
        {label}{required && <Label style={styles.required}> *</Label>}
      </Label>
      {children}
    </View>
  );
}

function SegmentedPicker({ options, selected, onSelect }) {
  return (
    <View style={styles.segmented}>
      {options.map((opt) => (
        <Pressable
          key={opt}
          style={({ pressed }) => [
            styles.segmentBtn,
            selected === opt && styles.segmentBtnActive,
            pressed && styles.segmentBtnPressed,
          ]}
          onPress={() => onSelect(opt)}
        >
          <Caption style={[styles.segmentText, selected === opt && styles.segmentTextActive]}>
            {opt}
          </Caption>
        </Pressable>
      ))}
    </View>
  );
}

export default function AddMedicationForm({ initialValues, onSubmit, onCancel }) {
  const profile = useAuthStore((s) => s.profile);
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const seniorName = connectedSeniors.length > 0 ? connectedSeniors[0].senior_name.split(' ')[0] : 'your senior';
  
  const addMedication = useMedicationStore((s) => s.addMedication);
  const updateMedication = useMedicationStore((s) => s.updateMedication);
  const isEditing = !!initialValues?.id;

  const [name, setName] = useState(initialValues?.name || '');
  const [dosage, setDosage] = useState(initialValues?.dosage || '');
  const [form, setForm] = useState(initialValues?.form || 'Tablet');
  const [frequency, setFrequency] = useState(initialValues?.frequency || 'Daily');
  const [times, setTimes] = useState(initialValues?.times || ['8:00 AM']);
  const [instructions, setInstructions] = useState(initialValues?.instructions || '');
  const [foodInstruction, setFoodInstruction] = useState(initialValues?.foodInstruction || 'After Food');
  const [priority, setPriority] = useState(initialValues?.priority || 'Normal');
  const [notes, setNotes] = useState(initialValues?.notes || '');

  const addTimeSlot = () => {
    setTimes((prev) => [...prev, '']);
  };

  const removeTimeSlot = (index) => {
    setTimes((prev) => prev.filter((_, i) => i !== index));
  };

  const updateTimeSlot = (index, value) => {
    setTimes((prev) => prev.map((t, i) => (i === index ? value : t)));
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Required', 'Medication name is required.');
      return;
    }
    if (!dosage.trim()) {
      Alert.alert('Required', 'Dosage is required.');
      return;
    }
    if (times.some((t) => !t.trim())) {
      Alert.alert('Required', 'Please fill in all reminder times or remove empty ones.');
      return;
    }

    const med = {
      seniorId: connectedSeniors.length > 0 ? connectedSeniors[0].senior_id : 'senior_unknown',
      name: name.trim(),
      dosage: dosage.trim(),
      form,
      frequency,
      times,
      instructions: instructions.trim(),
      foodInstruction,
      priority,
      notes: notes.trim(),
      createdBy: profile?.id || 'caregiver_unknown',
    };

    if (isEditing) {
      updateMedication(initialValues.id, med);
    } else {
      addMedication(med);
    }

    onSubmit?.();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Title style={styles.formTitle}>
        {isEditing ? 'Edit Medication' : 'Add Medication'}
      </Title>

      <FormField label="Medication Name" required>
        <TextInput
          style={styles.textInput}
          value={name}
          onChangeText={setName}
          placeholder="e.g. Lisinopril"
          placeholderTextColor={colors.textSecondary}
        />
      </FormField>

      <FormField label="Dosage" required>
        <TextInput
          style={styles.textInput}
          value={dosage}
          onChangeText={setDosage}
          placeholder="e.g. 10mg"
          placeholderTextColor={colors.textSecondary}
        />
      </FormField>

      <FormField label="Form">
        <SegmentedPicker options={FORMS} selected={form} onSelect={setForm} />
      </FormField>

      <FormField label="Frequency">
        <SegmentedPicker options={FREQUENCIES} selected={frequency} onSelect={setFrequency} />
      </FormField>

      <FormField label="Reminder Times" required>
        {times.map((t, index) => (
          <View key={index} style={styles.timeRow}>
            <TextInput
              style={[styles.textInput, { flex: 1 }]}
              value={t}
              onChangeText={(v) => updateTimeSlot(index, v)}
              placeholder="e.g. 8:00 AM"
              placeholderTextColor={colors.textSecondary}
            />
            {times.length > 1 && (
              <Pressable style={styles.removeBtn} onPress={() => removeTimeSlot(index)}>
                <Ionicons name="close-circle" size={22} color={colors.error} />
              </Pressable>
            )}
          </View>
        ))}
        <Pressable style={styles.addTimeBtn} onPress={addTimeSlot}>
          <Ionicons name="add-circle-outline" size={20} color={colors.primaryBlue} />
          <Caption style={styles.addTimeBtnText}>Add Another Time</Caption>
        </Pressable>
      </FormField>

      <FormField label="Food Instructions">
        <SegmentedPicker options={FOOD_INSTRUCTIONS} selected={foodInstruction} onSelect={setFoodInstruction} />
      </FormField>

      <FormField label="Priority">
        <SegmentedPicker options={PRIORITIES} selected={priority} onSelect={setPriority} />
      </FormField>

      <FormField label="Instructions">
        <TextInput
          style={[styles.textInput, styles.multiline]}
          value={instructions}
          onChangeText={setInstructions}
          placeholder="e.g. 1 tablet with a full glass of water"
          placeholderTextColor={colors.textSecondary}
          multiline
          numberOfLines={3}
        />
      </FormField>

      <FormField label="Notes">
        <TextInput
          style={[styles.textInput, styles.multiline]}
          value={notes}
          onChangeText={setNotes}
          placeholder={`Optional notes for ${seniorName}...`}
          placeholderTextColor={colors.textSecondary}
          multiline
          numberOfLines={3}
        />
      </FormField>

      <View style={styles.actions}>
        <Button label="Cancel" variant="outline" onPress={onCancel} fullWidth />
        <View style={{ height: spacing.sm }} />
        <Button
          label={isEditing ? 'Save Changes' : 'Add Medication'}
          variant="primary"
          onPress={handleSubmit}
          fullWidth
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: spacing.xl },
  formTitle: { fontSize: 24, fontWeight: '800', marginBottom: spacing.lg },
  field: { marginBottom: spacing.lg },
  fieldLabel: { fontWeight: '700', fontSize: 13, marginBottom: spacing.xs, color: colors.textPrimary },
  required: { color: colors.error },
  textInput: {
    backgroundColor: colors.surface, borderRadius: radius.md,
    paddingHorizontal: spacing.md, paddingVertical: spacing.md,
    fontSize: 16, color: colors.textPrimary,
    borderWidth: 1.5, borderColor: colors.divider,
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  segmented: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  segmentBtn: {
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: radius.full, borderWidth: 1.5, borderColor: colors.divider,
    backgroundColor: colors.surface,
  },
  segmentBtnActive: { backgroundColor: colors.primaryBlue, borderColor: colors.primaryBlue },
  segmentBtnPressed: { opacity: 0.75 },
  segmentText: { fontWeight: '600', color: colors.textSecondary, fontSize: 13 },
  segmentTextActive: { color: '#fff', fontWeight: '800' },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  removeBtn: { padding: 4 },
  addTimeBtn: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    paddingVertical: spacing.sm, marginTop: spacing.xs,
  },
  addTimeBtnText: { color: colors.primaryBlue, fontWeight: '700', fontSize: 13 },
  actions: { marginTop: spacing.md },
});
