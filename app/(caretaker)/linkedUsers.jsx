/**
 * app/(caretaker)/linkedUsers.jsx
 *
 * Caregiver "Senior" tab — linked seniors list + medication overview.
 */

import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { LinkedSeniorCard, MedicationScheduleCard } from '@/components/caretaker';
import { SectionHeader } from '@/components/senior';
import { useCaregiverStore, useMedicationStore } from '@/store';

export default function LinkedUsersScreen() {
  const router = useRouter();
  const linkedSeniors = useCaregiverStore((s) => s.linkedSeniors);
  const medications = useMedicationStore((s) => s.medications);

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageHeader}>
          <Title style={styles.pageTitle}>Senior</Title>
          <Body color={colors.textSecondary}>
            Linked senior profiles and medication overview.
          </Body>
        </View>

        <SectionHeader title="Linked Seniors" />
        {linkedSeniors.map((senior) => (
          <LinkedSeniorCard
            key={senior.id}
            senior={senior}
            onPress={() => {}}
          />
        ))}

        <SectionHeader
          title="Today's Medications"
          actionLabel="Manage"
          onActionPress={() => router.push('/(caretaker)/medication')}
        />
        <MedicationScheduleCard medications={medications} />

        <View style={{ height: 80 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 120 },
  pageHeader: { marginBottom: spacing.md },
  pageTitle: { fontSize: 28, fontWeight: '800', marginBottom: 2 },
});
