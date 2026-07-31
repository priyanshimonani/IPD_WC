/**
 * app/(senior)/home.jsx
 *
 * Senior Home Screen — Intelligent Health & Safety Companion.
 * Answers: "What is the safest and most important thing the senior should do next?"
 *
 * Renders:
 * - GreetingCard (with voice microphone affordance)
 * - CompanionMessage
 * - Large NextStepCard (application state engine)
 * - DailyJourneyCard (schedule timeline)
 * - HealthSummaryCard (calm 1-sentence reassurance)
 * - DeviceStatusCard
 * - Human-centric Quick Actions (Go Somewhere, Find Me, Health, Need Help)
 * - FloatingSOS & SOSModal confirmation countdown UI
 */

import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Screen } from '@/components/layout';
import { Subtitle } from '@/components/typography';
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
} from '@/components/senior';
import { useCompanionStore } from '@/store';

export default function SeniorHomeScreen() {
  const router = useRouter();
  const senior = useCompanionStore((state) => state.senior);
  const steps = useCompanionStore((state) => state.steps);
  const startGuidance = useCompanionStore((state) => state.startGuidance);
  const destinations = useCompanionStore((state) => state.destinations);

  const [sosVisible, setSosVisible] = useState(false);

  const handleVoicePress = () => {
    Alert.alert(
      'Voice Assistant Ready',
      'In a future update, you can speak commands like "Take me home", "Call Sarah", or "Check my heart rate".'
    );
  };

  const handleQuickAction = (action) => {
    if (action === 'go') {
      router.push('/(senior)/journey');
    } else if (action === 'find') {
      router.push('/(senior)/location');
    } else if (action === 'health') {
      Alert.alert(
        'Health Status Normal',
        'Heart rate 72 bpm, blood pressure stable. Sarah received your daily check-in.'
      );
    } else if (action === 'help') {
      setSosVisible(true);
    }
  };

  const handleStepAction = (step) => {
    if (step.type === 'appointment' || step.type === 'home') {
      const targetDest =
        destinations.find((d) => (step.type === 'home' ? d.isHome : d.id === 'clinic')) ||
        destinations[0];
      startGuidance(targetDest);
      router.push('/(senior)/journey');
    }
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Greeting & Voice Mic */}
        <GreetingCard
          name={senior.name || 'Eleanor'}
          onVoicePress={handleVoicePress}
        />

        {/* 2. Calm Companion Status */}
        <CompanionMessage
          statusLabel="All Systems Normal"
          message="Everything looks good today. Your watch is connected and Sarah can see your location."
        />

        {/* 3. Primary State Engine Driver: NextStepCard */}
        <NextStepCard onActionPress={handleStepAction} />

        {/* 4. Human-Centric Quick Actions (Point 9) */}
        <SectionHeader title="Quick Actions" />
        <QuickActions onActionPress={handleQuickAction} />

        {/* 5. Today's Journey Timeline */}
        <DailyJourneyCard items={steps} />

        {/* 6. Calm Single-Sentence Health Summary */}
        <HealthSummaryCard
          statusText="All Vitals Normal"
          detailText="Heart rate 72 bpm • Blood pressure stable"
        />

        {/* 7. Device Connection Status */}
        <DeviceStatusCard
          deviceName="WearCare Companion Watch"
          batteryLevel={84}
          isConnected={true}
          lastSynced="Just now"
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Emergency SOS Button */}
      <FloatingSOS onPress={() => setSosVisible(true)} />

      {/* Dedicated SOS Confirmation Countdown Modal */}
      <SOSModal
        visible={sosVisible}
        onCancel={() => setSosVisible(false)}
        onConfirm={() => {
          setSosVisible(false);
          Alert.alert(
            'Emergency Alert Sent',
            'Sarah has been notified and emergency services are on standby.'
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 100,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    minHeight: 104,
    ...shadows.sm,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  actionIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
