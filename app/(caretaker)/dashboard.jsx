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
import {
  useCaregiverStore,
  useMedicationStore,
  useAuthStore,
  useConnectionStore,
  useSOSStore,
} from '@/store';
import { MOCK_HEALTH_SUMMARY } from '@/data';
import { connectionService } from '@/services';

export default function CaretakerDashboard() {
  const router = useRouter();
  const profile = useAuthStore((s) => s.profile);
  const medications = useMedicationStore((s) => s.medications);
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const loadConnectedSeniors = useConnectionStore((s) => s.loadConnectedSeniors);
  const sosStatus = useSOSStore((s) => s.status);
  const sosIncident = useSOSStore((s) => s.incident);
  const startFallCountdown = useSOSStore((s) => s.startFallCountdown);

  const senior = connectedSeniors.length > 0 ? connectedSeniors[0] : null;
  const seniorName = senior?.senior_name || 'your senior';

  useEffect(() => {
    loadConnectedSeniors();
  }, []);

  const handleQuickAction = (key) => {
    switch (key) {
      case 'call':
        Alert.alert(`Calling ${seniorName}`, 'Voice call — future integration.');
        break;
      case 'sos':
        Alert.alert('Emergency SOS', `Sending emergency alert to ${seniorName} and local services.`);
        break;
      case 'med':
        router.push('/(caretaker)/medication');
        break;
      case 'location':
        router.push('/(caretaker)/location');
        break;
    }
  };

  const handleSimulateFall = () => {
    if (!senior) return;
    if (
      ['countdown', 'alerting', 'acknowledged', 'escalating'].includes(sosStatus) &&
      !sosIncident?.isSimulated
    ) {
      Alert.alert(
        'Live incident active',
        'A test fall cannot replace an active non-test incident.'
      );
      return;
    }

    startFallCountdown({
      seniorName: senior.senior_name || senior.fullName,
      isSimulated: true,
    });
    router.push('/(senior)/sos?mode=test');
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
          <Body color={colors.textSecondary}>Good morning, {profile?.full_name?.split(' ')[0] || 'Caregiver'} 👋</Body>
        </View>

        {__DEV__ && (
          <View style={styles.simulateWrap}>
            <Button
              label="SIMULATE FALL"
              onPress={handleSimulateFall}
              disabled={!senior}
              accessibilityLabel={`Simulate a test fall for ${seniorName}`}
              accessibilityHint="Opens the senior fall countdown. No real alert or call is sent."
              style={styles.simulateButton}
              labelStyle={styles.simulateLabel}
            />
            <Body style={styles.simulateNote} color={colors.textSecondary}>
              {senior
                ? 'Development test only — no real notifications or calls.'
                : 'Connect a senior to enable fall simulation.'}
            </Body>
          </View>
        )}

        {sosIncident && ['countdown', 'alerting', 'acknowledged', 'escalating'].includes(sosStatus) && (
          <View style={styles.incidentLinkWrap}>
            <Button
              label="VIEW SOS INCIDENT"
              onPress={() => router.push('/(caretaker)/sos-incident')}
              style={styles.incidentButton}
            />
          </View>
        )}

        {/* 1. Senior Status */}
        <SectionHeader title="Senior Status" />
        <SeniorStatusCard senior={senior} />

        {/* 2. Current Activity */}
        <SectionHeader title="Current Activity" />
        <CurrentActivityCard
          activity="At Home"
          detail={`${seniorName} is resting at 420 Elm Street, Greenwood`}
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
  simulateWrap: { marginBottom: spacing.lg },
  simulateButton: { backgroundColor: colors.error, minHeight: 62 },
  simulateLabel: { fontSize: 20, fontWeight: '900' },
  simulateNote: { fontSize: 12, marginTop: spacing.xs, textAlign: 'center' },
  incidentLinkWrap: { marginBottom: spacing.md },
  incidentButton: { backgroundColor: colors.error, minHeight: 56 },
});
