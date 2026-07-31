/**
 * app/(senior)/journey.jsx
 *
 * Senior Companion Journey Screen (renamed from Navigation — Point 1).
 * Features two distinct modes:
 * 1. Destination Selection & Route Planning Mode
 * 2. Active Guidance Mode (DirectionCard + CurrentJourneyCard + Bottom Emergency Bar)
 *
 * Designed to consume future L, R, S, D ESP32 directional commands
 * without needing UI layout redesigns.
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';
import {
  NextStepCard,
  DestinationCard,
  RouteCard,
  DirectionCard,
  CurrentJourneyCard,
  SectionHeader,
  FloatingSOS,
  SOSModal,
  EmergencyBar,
} from '@/components/senior';
import { useCompanionStore } from '@/store';

export default function SeniorJourneyScreen() {
  const router = useRouter();
  const destinations = useCompanionStore((state) => state.destinations);
  const isGuidanceActive = useCompanionStore((state) => state.isGuidanceActive);
  const activeDestination = useCompanionStore((state) => state.activeDestination);
  const currentDirection = useCompanionStore((state) => state.currentDirection);
  const directionText = useCompanionStore((state) => state.directionText);
  const distanceToTurn = useCompanionStore((state) => state.distanceToTurn);
  const startGuidance = useCompanionStore((state) => state.startGuidance);
  const stopGuidance = useCompanionStore((state) => state.stopGuidance);
  const setDirectionCommand = useCompanionStore((state) => state.setDirectionCommand);

  const [selectedDest, setSelectedDest] = useState(destinations[1] || destinations[0]);
  const [sosVisible, setSosVisible] = useState(false);

  const handleStartTrip = (dest) => {
    const target = dest || selectedDest;
    startGuidance(target);
  };

  const handleStopTrip = () => {
    stopGuidance();
  };

  // ── ACTIVE GUIDANCE MODE (Point 5, 11) ───────────────────────
  if (isGuidanceActive) {
    const dest = activeDestination || selectedDest;

    return (
      <Screen style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Active Direction Card (ESP32 L/R/S/D ready) */}
          <DirectionCard
            command={currentDirection}
            instruction={directionText}
            distance={distanceToTurn}
          />

          {/* Current Journey Overview & Progress Bar */}
          <CurrentJourneyCard
            destinationName={dest.title}
            address={dest.address}
            eta={dest.eta}
            remainingDistance={dest.distance}
            progress={0.45}
          />

          {/* Subtle Demo Buttons to cycle ESP32 commands (L / R / S / D) */}
          <View style={styles.demoCommandRow}>
            <Button
              label="L"
              size="small"
              variant="outline"
              onPress={() =>
                setDirectionCommand('L', '30 meters', 'Turn Left onto Oak St')
              }
            />
            <Button
              label="R"
              size="small"
              variant="outline"
              onPress={() =>
                setDirectionCommand('R', '50 meters', 'Turn Right onto Elm St')
              }
            />
            <Button
              label="S"
              size="small"
              variant="outline"
              onPress={() =>
                setDirectionCommand('S', '200 meters', 'Continue Straight')
              }
            />
            <Button
              label="D"
              size="small"
              variant="primary"
              onPress={() =>
                setDirectionCommand(
                  'D',
                  'Arrived',
                  'You have arrived at your destination'
                )
              }
            />
          </View>
        </ScrollView>

        {/* Accessible Bottom Emergency Bar replaces Floating SOS (Point 11) */}
        <EmergencyBar
          caregiverName="Sarah"
          caregiverPhone="+15550192831"
          onSOSPress={() => setSosVisible(true)}
          onStopJourney={handleStopTrip}
        />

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

  // ── ROUTE PLANNING & DESTINATION SELECTION MODE ─────────────
  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Title style={styles.pageTitle}>Journey</Title>
          <Body color={colors.textSecondary}>
            Where would you like to go safely today?
          </Body>
        </View>

        {/* State Engine Next Step */}
        <NextStepCard onActionPress={() => handleStartTrip(selectedDest)} />

        {/* Selected Route Preview */}
        <SectionHeader title="Selected Route" />
        <RouteCard
          title={selectedDest.title}
          address={selectedDest.address}
          eta={selectedDest.eta}
          distance={selectedDest.distance}
          travelMode="Walking"
        />

        <View style={styles.startBtnWrap}>
          <Button
            label={`Start Journey to ${selectedDest.title}`}
            onPress={() => handleStartTrip(selectedDest)}
            variant="primary"
            fullWidth
          />
        </View>

        {/* Saved Destinations */}
        <SectionHeader
          title="Saved Places"
          actionLabel="Manage"
          onActionPress={() => router.push('/(senior)/destinations')}
        />

        {destinations.map((place) => (
          <DestinationCard
            key={place.id}
            title={place.title}
            address={place.address}
            eta={place.eta}
            distance={place.distance}
            icon={place.icon}
            isHome={place.isHome}
            onNavigate={() => handleStartTrip(place)}
          />
        ))}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Emergency SOS */}
      <FloatingSOS onPress={() => setSosVisible(true)} />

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
  header: {
    marginBottom: spacing.lg,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
  },
  startBtnWrap: {
    marginBottom: spacing.xl,
  },
  demoCommandRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
