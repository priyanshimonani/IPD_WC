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

import React, { useEffect, useState } from 'react';
import { speak, stopSpeaking } from '@/utils/speak';
import { View, ScrollView, StyleSheet } from 'react-native';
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
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiver = connectedCaregivers.length > 0 ? connectedCaregivers[0] : null;
  const caregiverName = caregiver ? caregiver.caregiver_name.split(' ')[0] : 'your caregiver';
  const caregiverPhone = caregiver ? caregiver.caregiver_phone : '+15550192831';

  const isArrived = currentDirection === 'D';
  const dest = activeDestination || selectedDest;

  // Read each new direction aloud while voice guidance is on
  useEffect(() => {
    if (!isGuidanceActive || !audioEnabled) {
      stopSpeaking();
      return;
    }
    if (isArrived) {
      speak(`You have arrived at ${dest?.title || 'your destination'}.`);
    } else if (directionText) {
      const near = distanceToTurn && !/arrived/i.test(distanceToTurn) ? `In ${distanceToTurn.replace(/(\d+)\s*m\b/, '$1 metres')}, ` : '';
      speak(`${near}${directionText.charAt(0).toLowerCase()}${directionText.slice(1)}.`);
    }
  }, [isGuidanceActive, audioEnabled, currentDirection, directionText, distanceToTurn, isArrived]);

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
        {/* key: fresh scroll view, so the trip opens at the top with the arrow in view */}
        <ScrollView
          key="guidance"
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* No search banner here: "Stop Journey" in the bottom bar ends the trip. */}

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

              <AudioGuidanceToggle
                isEnabled={audioEnabled}
                onToggle={() => setAudioEnabled((v) => !v)}
              />

              {/* Journey overview + progress bar */}
              <CurrentJourneyCard
                destinationName={dest?.title}
                address={dest?.address}
                eta={dest?.eta}
                remainingDistance={dest?.distance}
                progress={0.45}
              />


              {/* Demo direction buttons (simulates ESP32 commands) */}
              <SectionHeader title="Demo: watch commands" />
              <View style={styles.demoRow}>
                {['L', 'S', 'R', 'D'].map((cmd) => (
                  <View key={cmd} style={styles.demoCell}>
                  <Button
                    label={{ L: '← Left', S: '↑ Straight', R: '→ Right', D: '✓ Arrive' }[cmd]}
                    size="small"
                    fullWidth
                    variant={cmd === 'D' ? 'primary' : 'outline'}
                    onPress={() => {
                      const map = {
                        L: ['L', '30m', 'Turn Left onto JP Road'],
                        R: ['R', '50m', 'Turn Right onto Link Road'],
                        S: ['S', '200m', 'Continue Straight'],
                        D: ['D', 'Arrived', 'You have arrived'],
                      };
                      setDirectionCommand(...map[cmd]);
                    }}
                  />
                  </View>
                ))}
              </View>
            </>
          )}
        </ScrollView>

        {/* Bottom emergency bar */}
        <EmergencyBar
          caregiverName={caregiverName}
          caregiverPhone={caregiverPhone}
          onSOSPress={() =>
            router.push({
              pathname: '/(senior)/sos',
              params: { mode: 'manual', request: `${Date.now()}-${Math.random()}` },
            })
          }
          onStopJourney={() => {
            stopGuidance();
            setDirectionCommand('R', '50 meters', 'Turn Right');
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

        {/* Search bar: picking a place starts the trip (one decision, not two) */}
        <SearchDestination
          destinations={destinations}
          onSelectDestination={(d) => {
            setSelectedDest(d);
            handleStartTrip(d);
          }}
        />

        {/* My places: the caretaker manages this list, so no edit controls here */}
        <SectionHeader title="My Places" />
        {destinations.map((place) => (
          <DestinationCard
            key={place.id}
            title={place.title}
            address={place.address}
            eta={place.eta}
            distance={place.distance}
            icon={place.icon}
            isHome={place.isHome}
            // No button on Home when you are already there
            onNavigate={
              place.isHome && place.distance === 'Here'
                ? undefined
                : () => {
                    setSelectedDest(place);
                    handleStartTrip(place);
                  }
            }
          />
        ))}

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
  guidanceHeader: {
    marginBottom: spacing.md,
  },
  header: { marginBottom: spacing.md },
  pageTitle: { fontSize: 30, fontWeight: '800', marginBottom: 2 },
  startWrap: { marginBottom: spacing.xl },
  demoRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  demoCell: { flex: 1 },
  bottomSpacer: { height: spacing.xl },
});
