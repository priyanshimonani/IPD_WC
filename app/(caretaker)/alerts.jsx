/**
 * app/(caretaker)/alerts.jsx
 *
 * Caregiver Alerts screen — all SOS, missed medication, device, and zone alerts.
 * Filterable by Active / Resolved / All.
 * Each alert can be Resolved or Dismissed.
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body, Caption } from '@/components/typography';
import { AlertCard } from '@/components/caretaker';
import { useAlertStore, useConnectionStore } from '@/store';

const FILTERS = ['Active', 'All', 'Resolved'];

export default function AlertsScreen() {
  const router = useRouter();
  const alerts = useAlertStore((s) => s.alerts);
  const resolveAlert = useAlertStore((s) => s.resolveAlert);
  const dismissAlert = useAlertStore((s) => s.dismissAlert);
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const seniorName = connectedSeniors.length > 0 ? connectedSeniors[0].senior_name : 'your senior';
  const [filter, setFilter] = useState('Active');

  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'Active') return !a.isResolved;
    if (filter === 'Resolved') return a.isResolved;
    return true;
  });

  const activeCount = alerts.filter((a) => !a.isResolved).length;

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.pageHeader}>
          <View style={styles.headerRow}>
            <Title style={styles.pageTitle}>Alerts</Title>
            {activeCount > 0 && (
              <View style={styles.countBadge}>
                <Caption style={styles.countText}>{activeCount} active</Caption>
              </View>
            )}
          </View>
          <Body color={colors.textSecondary}>
            {seniorName}'s health and safety notifications.
          </Body>
        </View>

        {/* Filter tabs */}
        <View style={styles.filterRow}>
          {FILTERS.map((f) => (
            <Pressable
              key={f}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
              onPress={() => setFilter(f)}
            >
              <Caption style={[styles.filterText, filter === f && styles.filterTextActive]}>
                {f}
              </Caption>
            </Pressable>
          ))}
        </View>

        {/* Alert list */}
        {filteredAlerts.length === 0 ? (
          <View style={styles.emptyState}>
            <Title style={styles.emptyIcon}>✅</Title>
            <Body style={styles.emptyText} color={colors.textSecondary}>
              {filter === 'Active'
                ? `No active alerts. ${seniorName} is safe!`
                : 'No alerts found.'}
            </Body>
          </View>
        ) : (
          filteredAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onResolve={resolveAlert}
              onDismiss={dismissAlert}
              onViewDetails={(selectedAlert) => {
                if (['sos', 'fall_detection'].includes(selectedAlert.type)) {
                  router.push('/(caretaker)/sos-incident');
                }
              }}
            />
          ))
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
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: 2 },
  pageTitle: { fontSize: 28, fontWeight: '800' },
  countBadge: {
    backgroundColor: colors.errorLight, paddingHorizontal: 10,
    paddingVertical: 4, borderRadius: radius.full,
  },
  countText: { color: colors.error, fontWeight: '800', fontSize: 12 },
  filterRow: {
    flexDirection: 'row', gap: spacing.xs,
    marginBottom: spacing.md,
  },
  filterBtn: {
    flex: 1, alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1.5, borderColor: colors.divider,
    backgroundColor: colors.surface,
  },
  filterBtnActive: {
    backgroundColor: colors.primaryBlue,
    borderColor: colors.primaryBlue,
  },
  filterText: { fontWeight: '700', color: colors.textSecondary, fontSize: 13 },
  filterTextActive: { color: '#fff', fontWeight: '800' },
  emptyState: { alignItems: 'center', paddingVertical: spacing.xl * 2, gap: spacing.md },
  emptyIcon: { fontSize: 48 },
  emptyText: { textAlign: 'center', fontSize: 15 },
});
