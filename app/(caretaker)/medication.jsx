/**
 * app/(caretaker)/medication.jsx
 *
 * Caregiver Medication Management screen.
 * Full CRUD interface for managing Eleanor's medications.
 * Filter by status: Active / All / Paused.
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body, Caption } from '@/components/typography';
import { MedicationListItem, MedicationScheduleCard } from '@/components/caretaker';
import { SectionHeader } from '@/components/senior';
import { useMedicationStore, useConnectionStore } from '@/store';

const FILTERS = ['Active', 'All', 'Paused'];

export default function MedicationScreen() {
  const router = useRouter();
  const medications = useMedicationStore((s) => s.medications);
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const seniorName = connectedSeniors.length > 0 ? connectedSeniors[0].senior_name : 'your senior';
  const [filter, setFilter] = useState('Active');
  const [view, setView] = useState('schedule'); // 'schedule' | 'list'

  const filtered = medications.filter((m) => {
    if (filter === 'Active') return m.status === 'active';
    if (filter === 'Paused') return m.status === 'paused';
    return true;
  });

  const activeCount = medications.filter((m) => m.status === 'active').length;

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.pageHeader}>
          <View style={styles.headerRow}>
            <Title style={styles.pageTitle}>Medications</Title>
            <Pressable
              style={styles.addBtn}
              onPress={() => router.push('/(caretaker)/editMedication')}
              accessibilityLabel="Add medication"
            >
              <Ionicons name="add" size={22} color="#fff" />
            </Pressable>
          </View>
          <Body color={colors.textSecondary}>
            {activeCount} active medication{activeCount !== 1 ? 's' : ''} for {seniorName}.
          </Body>
        </View>

        {/* View toggle */}
        <View style={styles.viewToggleRow}>
          <Pressable
            style={[styles.viewBtn, view === 'schedule' && styles.viewBtnActive]}
            onPress={() => setView('schedule')}
          >
            <Ionicons name="calendar" size={15} color={view === 'schedule' ? '#fff' : colors.textSecondary} />
            <Caption style={[styles.viewBtnText, view === 'schedule' && styles.viewBtnTextActive]}>
              Schedule
            </Caption>
          </Pressable>
          <Pressable
            style={[styles.viewBtn, view === 'list' && styles.viewBtnActive]}
            onPress={() => setView('list')}
          >
            <Ionicons name="list" size={15} color={view === 'list' ? '#fff' : colors.textSecondary} />
            <Caption style={[styles.viewBtnText, view === 'list' && styles.viewBtnTextActive]}>
              List
            </Caption>
          </Pressable>
        </View>

        {view === 'schedule' ? (
          <>
            <SectionHeader title="Today's Schedule" />
            <MedicationScheduleCard medications={medications} />
          </>
        ) : (
          <>
            {/* Status filter */}
            <View style={styles.filterRow}>
              {FILTERS.map((f) => (
                <Pressable
                  key={f}
                  style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
                  onPress={() => setFilter(f)}
                >
                  <Caption style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Caption>
                </Pressable>
              ))}
            </View>

            {/* Medication list */}
            <SectionHeader title={`${filter} Medications`} />
            {filtered.length === 0 ? (
              <View style={styles.emptyState}>
                <Body color={colors.textSecondary}>No {filter.toLowerCase()} medications.</Body>
              </View>
            ) : (
              filtered.map((med) => (
                <MedicationListItem
                  key={med.id}
                  medication={med}
                  onEdit={(m) =>
                    router.push({ pathname: '/(caretaker)/editMedication', params: { id: m.id } })
                  }
                />
              ))
            )}
          </>
        )}

        <View style={{ height: 80 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 120 },
  pageHeader: { marginBottom: spacing.md },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  pageTitle: { fontSize: 28, fontWeight: '800', flex: 1 },
  addBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.primaryBlue,
    justifyContent: 'center', alignItems: 'center', ...shadows.sm,
  },
  viewToggleRow: {
    flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md,
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.xs, borderWidth: 1, borderColor: colors.divider,
  },
  viewBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 5, paddingVertical: spacing.sm, borderRadius: radius.lg,
  },
  viewBtnActive: { backgroundColor: colors.primaryBlue },
  viewBtnText: { fontWeight: '700', fontSize: 13, color: colors.textSecondary },
  viewBtnTextActive: { color: '#fff', fontWeight: '800' },
  filterRow: { flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.md },
  filterBtn: {
    flex: 1, alignItems: 'center', paddingVertical: spacing.sm,
    borderRadius: radius.full, borderWidth: 1.5,
    borderColor: colors.divider, backgroundColor: colors.surface,
  },
  filterBtnActive: { backgroundColor: colors.primaryBlue, borderColor: colors.primaryBlue },
  filterText: { fontWeight: '700', color: colors.textSecondary, fontSize: 13 },
  filterTextActive: { color: '#fff', fontWeight: '800' },
  emptyState: { alignItems: 'center', paddingVertical: spacing.xl },
});
