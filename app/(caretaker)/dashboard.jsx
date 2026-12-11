/**
 * app/(caretaker)/dashboard.jsx
 *
 * Caregiver Command Center — Dashboard Screen.
 * Primary hub: Senior Status → Current Activity → Health Summary
 * → Medication Status → Upcoming Journey → Quick Actions
 */

import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert, Linking, Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
  useAlertStore,
} from '@/store';
import { MOCK_HEALTH_SUMMARY } from '@/data';
import { DEMO_SENIOR } from '@/utils/demoSenior';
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

  // Dev/demo builds: with no real link yet, show the sample senior so the demo needs no linking step.
  const senior = connectedSeniors.length > 0 ? connectedSeniors[0] : DEMO_SENIOR;
  const seniorName = senior?.senior_name?.split(' ')[0] || 'Your senior';
  const allAlerts = useAlertStore((s) => s.alerts);
  const activeAlerts = allAlerts.filter((a) => !a.isResolved);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    loadConnectedSeniors();
  }, []);

  const handleQuickAction = (key) => {
    switch (key) {
      case 'call':
        if (senior?.senior_phone) Linking.openURL(`tel:${senior.senior_phone}`).catch(() => {});
        else Alert.alert(`Call ${seniorName}`, 'No phone number saved for this senior yet.');
        break;
      case 'sos':
        // A caretaker can't "send SOS" to the senior; the useful emergency action is the ambulance.
        Alert.alert('Call ambulance (108)?', `Use this if ${seniorName} needs urgent medical help.`, [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Call 108', onPress: () => Linking.openURL('tel:108').catch(() => {}) },
        ]);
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
    router.push('/(caretaker)/sos-incident?mode=test');
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Page header */}
        <View style={styles.pageHeader}>
          <Title style={styles.pageTitle}>Dashboard</Title>
          <Body color={colors.textSecondary}>
            {greeting}{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''} 👋
          </Body>
        </View>

        {/* What needs attention first: open alerts */}
        {senior && activeAlerts.length > 0 && (
          <Pressable
            onPress={() => router.push('/(caretaker)/alerts')}
            style={styles.alertBanner}
            accessibilityRole="button"
          >
            <Ionicons name="warning" size={22} color={colors.surface} />
            <Text style={styles.alertBannerText}>
              {activeAlerts.length === 1 ? '1 alert needs' : `${activeAlerts.length} alerts need`} your attention
            </Text>
            <Text style={styles.alertBannerLink}>View ›</Text>
          </Pressable>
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
        <SectionHeader title={senior ? `${seniorName}'s status` : 'Your senior'} />
        <SeniorStatusCard senior={senior} />
        {!senior && (
          <Button
            label="Connect to a senior"
            onPress={() => router.push('/(caretaker)/connect-senior')}
            fullWidth
            style={{ marginBottom: spacing.md }}
          />
        )}

        {/* Everything below is about the linked senior: hidden until one is connected */}
        {senior && (<>
        {/* 2. Current Activity */}
        <SectionHeader title="Current Activity" />
        <CurrentActivityCard
          activity="At Home"
          detail={`${seniorName} is resting at Lotus Heights, Andheri West`}
          icon="home"
        />

        {/* 3. Quick Actions */}
        <SectionHeader title="Quick Actions" />
        <QuickActionsGrid onActionPress={handleQuickAction} seniorName={seniorName} />

        {/* 4. Health Summary */}
        <SectionHeader title="Health Summary" />
        <HealthMetricsCard
          health={{ ...MOCK_HEALTH_SUMMARY, statusText: `${seniorName}'s heart rate and vitals are steady today.` }}
        />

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
          destination="Lokhandwala Health Clinic"
          address="Lokhandwala Complex, Andheri West"
          time="2:15 PM"
          eta="12 min"
          distance="0.8 km"
        />
        </>)}

        <View style={{ height: 80 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 120 },
  pageHeader: { marginBottom: spacing.md },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.warning,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  alertBannerText: { flex: 1, color: colors.surface, fontSize: 16, fontWeight: '700' },
  alertBannerLink: { color: colors.surface, fontSize: 16, fontWeight: '800' },
  pageTitle: { fontSize: 28, fontWeight: '800', marginBottom: 2 },
  simulateWrap: { marginBottom: spacing.lg },
  simulateButton: { backgroundColor: colors.error, minHeight: 62 },
  simulateLabel: { fontSize: 20, fontWeight: '900' },
  simulateNote: { fontSize: 12, marginTop: spacing.xs, textAlign: 'center' },
  incidentLinkWrap: { marginBottom: spacing.md },
  incidentButton: { backgroundColor: colors.error, minHeight: 56 },
});
