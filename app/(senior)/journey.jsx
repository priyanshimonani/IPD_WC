/**
 * app/(senior)/journey.jsx
 *
 * Senior Companion Journey Screen.
 * Two modes:
 *   1. Destination Selection — search bar + saved places + route preview + map
 *   2. Active Guidance — large direction arrow + journey overview + audio toggle
 *
 * ESP32-ready: direction state (L/R/S/D) driven by Zustand companionStore.
 * Google Maps ready: MapContainer is a 1:1-replaceable placeholder.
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
  MapContainer,
  ArrivalCard,
  AudioGuidanceToggle,
  SearchDestination,
  TransportSelector,
  SectionHeader,
  FloatingSOS,
  SOSModal,
  EmergencyBar,
} from '@/components/senior';
import { useCompanionStore, useConnectionStore } from '@/store';

export default function SeniorJourneyScreen() {
  const router = useRouter();
  const destinations = useCompanionStore((s) => s.destinations);
  const isGuidanceActive = useCompanionStore((s) => s.isGuidanceActive);
  const activeDestination = useCompanionStore((s) => s.activeDestination);
  const currentDirection = useCompanionStore((s) => s.currentDirection);
  const directionText = useCompanionStore((s) => s.directionText);
  const distanceToTurn = useCompanionStore((s) => s.distanceToTurn);
  const startGuidance = useCompanionStore((s) => s.startGuidance);
  const stopGuidance = useCompanionStore((s) => s.stopGuidance);
  const setDirectionCommand = useCompanionStore((s) => s.setDirectionCommand);

  // Local UI state
  const [selectedDest, setSelectedDest] = useState(destinations[1] || destinations[0]);
  const [travelMode, setTravelMode] = useState('walking');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [sosVisible, setSosVisible] = useState(false);
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiver = connectedCaregivers.length > 0 ? connectedCaregivers[0] : null;
  const caregiverName = caregiver ? caregiver.caregiver_name.split(' ')[0] : 'your caregiver';
  const caregiverPhone = caregiver ? caregiver.caregiver_phone : '+15550192831';

  const isArrived = currentDirection === 'D';
  const dest = activeDestination || selectedDest;

  const handleStartTrip = (target) => startGuidance(target || selectedDest);

  const handleReturnHome = () => {
    const home = destinations.find((d) => d.isHome) || destinations[0];
    startGuidance(home);
  };

  const handleFinishJourney = () => {
    stopGuidance();
    setDirectionCommand('R', '50 meters', 'Turn Right');
  };

  // ── ACTIVE GUIDANCE MODE ──────────────────────────────────────
  if (isGuidanceActive) {
    return (
      <Screen style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Top banner to easily return to SearchDestination page */}
          <View style={styles.guidanceHeader}>
            <Button
              label="🔍  Search / Change Destination"
              onPress={() => {
                stopGuidance();
                setDirectionCommand('R', '50 meters', 'Turn Right');
              }}
              variant="outline"
              fullWidth
            />
          </View>

          {/* Arrival state: D command */}
          {isArrived ? (
            <ArrivalCard
              destinationName={dest?.title}
              onReturnHome={handleReturnHome}
              onFinish={handleFinishJourney}
            />
          ) : (
            <>
              {/* Large direction arrow — ESP32 L/R/S/D ready */}
              <DirectionCard
                command={currentDirection}
                instruction={directionText}
                distance={distanceToTurn}
              />

              {/* Journey overview + progress bar */}
              <CurrentJourneyCard
                destinationName={dest?.title}
                address={dest?.address}
                eta={dest?.eta}
                remainingDistance={dest?.distance}
                progress={0.45}
              />

              {/* Audio guidance toggle — future TTS */}
              <AudioGuidanceToggle
                isEnabled={audioEnabled}
                onToggle={() => setAudioEnabled((v) => !v)}
              />

              {/* Demo direction buttons (simulates ESP32 commands) */}
              <SectionHeader title="Simulate ESP32 Commands (Demo)" />
              <View style={styles.demoRow}>
                {['L', 'R', 'S', 'D'].map((cmd) => (
                  <Button
                    key={cmd}
                    label={cmd}
                    size="small"
                    variant={cmd === 'D' ? 'primary' : 'outline'}
                    onPress={() => {
                      const map = {
                        L: ['L', '30m', 'Turn Left onto Oak St'],
                        R: ['R', '50m', 'Turn Right onto Elm St'],
                        S: ['S', '200m', 'Continue Straight'],
                        D: ['D', 'Arrived', 'You have arrived'],
                      };
                      setDirectionCommand(...map[cmd]);
                    }}
                  />
                ))}
              </View>
            </>
          )}
        </ScrollView>

        {/* Bottom emergency bar */}
        <EmergencyBar
          caregiverName={caregiverName}
          caregiverPhone={caregiverPhone}
          onSOSPress={() => setSosVisible(true)}
          onStopJourney={() => {
            stopGuidance();
            setDirectionCommand('R', '50 meters', 'Turn Right');
          }}
        />

        <SOSModal
          visible={sosVisible}
          onCancel={() => setSosVisible(false)}
          onConfirm={() => {
            setSosVisible(false);
            Alert.alert('Emergency Alert Sent', `${caregiverName} has been notified.`);
          }}
        />
      </Screen>
    );
  }

  // ── DESTINATION SELECTION MODE ────────────────────────────────
  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Title style={styles.pageTitle}>Journey</Title>
          <Body color={colors.textSecondary}>
            Where would you like to go today?
          </Body>
        </View>

        {/* Search bar */}
        <SearchDestination
          destinations={destinations}
          onSelectDestination={(d) => {
            setSelectedDest(d);
          }}
        />

        {/* Transport mode selector */}
        <TransportSelector selected={travelMode} onSelect={setTravelMode} />

        {/* State engine next step */}
        <NextStepCard onActionPress={() => handleStartTrip(selectedDest)} />

        {/* Placeholder map */}
        <MapContainer
          destinationName={selectedDest?.title}
          eta={selectedDest?.eta}
          distance={selectedDest?.distance}
        />

        {/* Route summary card */}
        <SectionHeader title="Selected Route" />
        <RouteCard
          title={selectedDest?.title}
          address={selectedDest?.address}
          eta={selectedDest?.eta}
          distance={selectedDest?.distance}
          travelMode={travelMode === 'walking' ? 'Walking' : 'Car'}
        />

        {/* Start Journey CTA */}
        <View style={styles.startWrap}>
          <Button
            label={`Start Journey to ${selectedDest?.title}`}
            onPress={() => handleStartTrip(selectedDest)}
            variant="primary"
            fullWidth
          />
        </View>

        {/* Saved places */}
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
            onNavigate={() => {
              setSelectedDest(place);
              handleStartTrip(place);
            }}
          />
        ))}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <FloatingSOS onPress={() => setSosVisible(true)} />

      <SOSModal
        visible={sosVisible}
        onCancel={() => setSosVisible(false)}
        onConfirm={() => {
          setSosVisible(false);
          Alert.alert('Emergency Alert Sent', `${caregiverName} has been notified.`);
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
  guidanceHeader: {
    marginBottom: spacing.md,
  },
  header: { marginBottom: spacing.md },
  pageTitle: { fontSize: 30, fontWeight: '800', marginBottom: 2 },
  startWrap: { marginBottom: spacing.xl },
  demoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.xl,
  },
  bottomSpacer: { height: spacing.xl },
});
