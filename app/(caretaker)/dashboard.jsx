/**
 * app/(caretaker)/dashboard.jsx
 *
 * Caregiver Command Center — Dashboard Screen.
 * Primary hub: Senior Status → Current Activity → Health Summary
 * → Medication Status → Upcoming Journey → Quick Actions
 */

import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import { Title, Body } from '@/components/typography';
import {
  SeniorStatusCard,
  CurrentActivityCard,
  HealthMetricsCard,
  MedicationScheduleCard,
  UpcomingJourneyCard,
  QuickActionsGrid,
} from '@/components/caretaker';
import { SectionHeader } from '@/components/senior';
import { useCaregiverStore, useMedicationStore } from '@/store';
import { MOCK_HEALTH_SUMMARY } from '@/data';
import { connectionService } from '@/services';
import { useConnectionStore } from '@/store';

export default function CaretakerDashboard() {
  const router = useRouter();
  const linkedSeniors = useCaregiverStore((s) => s.linkedSeniors);
  const medications = useMedicationStore((s) => s.medications);
  const senior = linkedSeniors[0];
  const loadReceivedRequests =
  useConnectionStore((s) => s.loadReceivedRequests);

const pendingReceived =
  useConnectionStore((s) => s.pendingReceived);

  useEffect(() => {
  connectionService.getSentRequests().then((result) => {
    console.log("Sent Requests:", result);
  });
}, []);

  const handleQuickAction = (key) => {
    switch (key) {
      case 'call':
        Alert.alert('Calling Eleanor', 'Voice call — future integration.');
        break;
      case 'sos':
        Alert.alert('Emergency SOS', 'Sending emergency alert to Eleanor and local services.');
        break;
      case 'med':
        router.push('/(caretaker)/medication');
        break;
      case 'location':
        router.push('/(caretaker)/location');
        break;
    }
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Page header */}
        <View style={styles.pageHeader}>
          <Title style={styles.pageTitle}>Command Center</Title>
          <Body color={colors.textSecondary}>Good morning, Sarah 👋</Body>
        </View>

        <Button
  label="Test Store"
  onPress={async () => {
    await loadReceivedRequests();

    console.log(
      useConnectionStore.getState().pendingReceived
    );
  }}
/>

        {/* 1. Senior Status */}
        <SectionHeader title="Senior Status" />
        <SeniorStatusCard senior={senior} />

        {/* 2. Current Activity */}
        <SectionHeader title="Current Activity" />
        <CurrentActivityCard
          activity="At Home"
          detail="Eleanor is resting at 420 Elm Street, Greenwood"
          icon="home"
        />

        {/* 3. Quick Actions */}
        <SectionHeader title="Quick Actions" />
        <QuickActionsGrid onActionPress={handleQuickAction} />

        {/* 4. Health Summary */}
        <SectionHeader title="Health Summary" />
        <HealthMetricsCard health={MOCK_HEALTH_SUMMARY} />

        {/* 5. Medication Status */}
        <SectionHeader
          title="Medication"
          actionLabel="Manage"
          onActionPress={() => router.push('/(caretaker)/medication')}
        />
        <MedicationScheduleCard medications={medications} />

        {/* 6. Upcoming Journey */}
        <SectionHeader title="Upcoming Journey" />
        <UpcomingJourneyCard
          destination="Greenwood Health Clinic"
          address="850 Health Way, Greenwood"
          time="2:15 PM"
          eta="12 min"
          distance="0.8 km"
        />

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
