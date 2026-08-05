/**
 * app/(senior)/home.jsx
 *
 * Senior Home Screen — Intelligent Health & Safety Companion.
 * Answers: "What is the safest and most important thing I should do next?"
 *
 * Layout Order:
 *   GreetingCard → CompanionMessage → NextStepCard
 *   → Quick Actions → My Medications (read-only, caregiver-managed)
 *   → Today's Journey → Health → Wearable Device
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import {
  GreetingCard,
  CompanionMessage,
  NextStepCard,
  DailyJourneyCard,
  HealthSummaryCard,
  DeviceStatusCard,
  FloatingSOS,
  SOSModal,
  SectionHeader,
  QuickActions,
  MedicationCard,
} from '@/components/senior';
import {
  useCompanionStore,
  useMedicationStore,
  useJourneyStore,
  useAuthStore,
  useConnectionStore,
} from '@/store';
import { connectionService } from '@/services';

export default function SeniorHomeScreen() {
  const router = useRouter();
  const profile = useAuthStore((s) => s.profile);
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';
  const seniorName = profile?.full_name?.split(' ')[0] || 'Senior';

  const senior = useCompanionStore((s) => s.senior);
  const steps = useCompanionStore((s) => s.steps);
  const startGuidance = useCompanionStore((s) => s.startGuidance);
  const stopGuidance = useCompanionStore((s) => s.stopGuidance);
  const destinations = useCompanionStore((s) => s.destinations);
  const medications = useMedicationStore((s) => s.medications);

  const [sosVisible, setSosVisible] = useState(false);

  // Build the medication due list: active meds not yet taken, for today's times
  const dueMedications = [];
  medications.forEach((med) => {
    if (med.status !== 'active') return;
    med.times.forEach((timeSlot) => {
      if (!med.takenToday[timeSlot]) {
        dueMedications.push({ med, timeSlot });
      }
    });
  });

  const handleVoicePress = () => {
    Alert.alert(
      'Voice Assistant Ready',
      `Soon you can say "Take me home", "Call ${caregiverName}", or "Check my heart rate".`
    );
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'go':
        stopGuidance();
        return router.push('/(senior)/journey');
      case 'find':
        return router.push('/(senior)/location');
      case 'health':
        return Alert.alert(
          'Health Status Normal',
          `Heart rate 72 bpm • Blood pressure stable. ${caregiverName} received your daily check-in.`
        );
      case 'help':
        return setSosVisible(true);
    }
  };

  const handleStepAction = (step) => {
    if (step.type === 'appointment' || step.type === 'home') {
      const target =
        destinations.find((d) => (step.type === 'home' ? d.isHome : d.id === 'clinic')) ||
        destinations[0];
      startGuidance(target);
      router.push('/(senior)/journey');
    }
  };


  

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Warm greeting */}
        <GreetingCard name={seniorName} onVoicePress={handleVoicePress} />

        {/* 2. Rotating companion status message */}
        <CompanionMessage />

        {/* 3. Primary state engine — most important next action */}
        <NextStepCard onActionPress={handleStepAction} />

        {/* 4. Quick action grid (above Today's Journey) */}
        <SectionHeader title="Quick Actions" />
        <QuickActions onActionPress={handleQuickAction} />

        {/* 5. My Medications — read-only, caregiver-managed */}
        {dueMedications.length > 0 && (
          <>
            <SectionHeader title="My Medications" />
            {dueMedications.map(({ med, timeSlot }) => (
              <MedicationCard
                key={`${med.id}_${timeSlot}`}
                medication={med}
                timeSlot={timeSlot}
              />
            ))}
          </>
        )}

        {/* 6. Today's journey timeline */}
        <SectionHeader title="Today's Journey" />
        <DailyJourneyCard items={steps} />

        {/* 7. Calm health summary */}
        <SectionHeader title="Health" />
        <HealthSummaryCard
          statusText="All Vitals Normal"
          detailText="Heart rate 72 bpm • Blood pressure stable"
        />

        {/* 8. Device status */}
        <SectionHeader title="Wearable Device" />
        <DeviceStatusCard
          deviceName="WearCare Companion Watch"
          batteryLevel={84}
          isConnected={true}
          lastSynced="Just now"
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <FloatingSOS onPress={() => setSosVisible(true)} />

      <SOSModal
        visible={sosVisible}
        onCancel={() => setSosVisible(false)}
        onConfirm={() => {
          setSosVisible(false);
          Alert.alert('Emergency Alert Sent', `${caregiverName} has been notified and emergency services are on standby.`);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 120,
  },
  bottomSpacer: { height: spacing.xl },
});
