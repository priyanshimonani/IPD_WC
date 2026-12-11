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
import { View, ScrollView, StyleSheet, Alert, Pressable, Text } from 'react-native';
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
  useDeviceStore,
} from '@/store';
import { connectionService } from '@/services';

export default function SeniorHomeScreen() {
  const router = useRouter();
  const profile = useAuthStore((s) => s.profile);
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';
  const seniorName = profile?.full_name?.split(' ')[0] || '';

  const senior = useCompanionStore((s) => s.senior);
  const steps = useCompanionStore((s) => s.steps);
  const startGuidance = useCompanionStore((s) => s.startGuidance);
  const stopGuidance = useCompanionStore((s) => s.stopGuidance);
  const destinations = useCompanionStore((s) => s.destinations);
  const medications = useMedicationStore((s) => s.medications);
  const currentStepIndex = useCompanionStore((s) => s.currentStepIndex);
  const connectedDevice = useDeviceStore((s) => s.connectedDevice);
  // Watch counts as connected once paired over BLE, or once the senior tapped "Connect Now" (demo on web).
  const watchConnected = !!connectedDevice || currentStepIndex > 0;
  const [showAllMeds, setShowAllMeds] = useState(false);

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
  // "8:00 PM" -> minutes since midnight, so doses show in the order they are due
  const toMinutes = (t) => {
    const m = /(\d+):(\d+)\s*(AM|PM)/i.exec(t || '');
    if (!m) return 0;
    return ((+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0)) * 60 + +m[2];
  };
  dueMedications.sort((a, b) => toMinutes(a.timeSlot) - toMinutes(b.timeSlot));
  const visibleMeds = showAllMeds ? dueMedications : dueMedications.slice(0, 1);
  const hiddenCount = dueMedications.length - visibleMeds.length;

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
        return router.push({
          pathname: '/(senior)/sos',
          params: { mode: 'manual', request: `${Date.now()}-${Math.random()}` },
        });
    }
  };

  const handleStepAction = (step) => {
    if (step.type === 'device') {
      router.push('/(senior)/ble-test');
      return;
    }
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
        <GreetingCard name={seniorName} />


        {/* 3. Primary state engine — most important next action */}
        <NextStepCard onActionPress={handleStepAction} />

        {/* 4. Quick action grid (above Today's Journey) */}
        <SectionHeader title="Quick Actions" />
        <QuickActions onActionPress={handleQuickAction} />

        {/* 5. My Medications — read-only, caregiver-managed */}
        {/* Hidden while the top card is already about medication, so the same dose isn't shown twice */}
        {dueMedications.length > 0 && steps[currentStepIndex]?.type !== 'medication' && (
          <>
            <SectionHeader title={showAllMeds ? 'My Medications' : 'Next Medication'} />
            {visibleMeds.map(({ med, timeSlot }) => (
              <MedicationCard
                key={`${med.id}_${timeSlot}`}
                medication={med}
                timeSlot={timeSlot}
              />
            ))}
            {(hiddenCount > 0 || showAllMeds) && (
              <Pressable
                style={styles.moreMeds}
                onPress={() => setShowAllMeds((v) => !v)}
                accessibilityRole="button"
              >
                <Text style={styles.moreMedsText}>
                  {showAllMeds ? 'Show less' : `Show ${hiddenCount} more for today`}
                </Text>
              </Pressable>
            )}
          </>
        )}

        {/* 6. Today's journey timeline */}
        

        {/* 7. Calm health summary */}
        <SectionHeader title="Health" />
        <HealthSummaryCard
          statusText="All Vitals Normal"
          detailText="Heart rate 72 bpm • Blood pressure stable"
        />

        {/* 8. Device status */}
        <SectionHeader title="Wearable Device" />
        <Pressable
          onPress={() => router.push('/(senior)/ble-test')}
          accessibilityRole="button"
          accessibilityLabel="Open my watch settings"
        >
          <DeviceStatusCard
            deviceName="WearCare Companion Watch"
            batteryLevel={84}
            isConnected={watchConnected}
            lastSynced="Just now"
          />
        </Pressable>

        {/* Demo only: what the watch does when it detects a fall (30 s "Did you fall?" countdown) */}
        {__DEV__ && (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/(senior)/sos',
                params: { mode: 'fall', request: `${Date.now()}-${Math.random()}` },
              })
            }
            style={styles.demoBox}
            accessibilityRole="button"
          >
            <Text style={styles.demoText}>Demo: simulate a fall</Text>
          </Pressable>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <FloatingSOS
        onPress={() =>
          router.push({
            pathname: '/(senior)/sos',
            params: { mode: 'manual', request: `${Date.now()}-${Math.random()}` },
          })
        }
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
  demoBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.primaryBlue,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  demoText: { color: colors.primaryBlue, fontWeight: '700', fontSize: 15 },
  moreMeds: {
    alignSelf: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  moreMedsText: { color: colors.primaryBlue, fontSize: 17, fontWeight: '700' },
});
