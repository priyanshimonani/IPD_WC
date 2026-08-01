/**
 * app/(caretaker)/editMedication.jsx
 *
 * Add / Edit Medication modal screen for caregivers.
 * Pre-fills form if `params.id` is provided (edit mode).
 * Pushes to this route from medication.jsx.
 */

import React from 'react';
import { StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import { AddMedicationForm } from '@/components/caretaker';
import { useMedicationStore } from '@/store';

export default function EditMedicationScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const medications = useMedicationStore((s) => s.medications);
  const initialValues = id ? medications.find((m) => m.id === id) : null;

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back button */}
        <Pressable
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
          onPress={() => router.back()}
          hitSlop={8}
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={22} color={colors.primaryBlue} />
        </Pressable>

        <AddMedicationForm
          initialValues={initialValues}
          onSubmit={() => router.back()}
          onCancel={() => router.back()}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 80,
  },
  backBtn: {
    marginBottom: spacing.md,
    alignSelf: 'flex-start',
    padding: spacing.xs,
  },
});
