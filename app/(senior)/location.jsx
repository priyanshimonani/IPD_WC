/**
 * app/(senior)/location.jsx
 *
 * Senior Companion Live Location Screen.
 * Renders:
 * - Custom UI MiniMap illustration (Point 3, no Google Maps SDK needed)
 * - GPS accuracy & location sharing toggle (LocationStatusCard)
 * - Deeply reassuring layered SafeZoneCard (Point 7)
 * - Caregiver visibility confirmation
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';
import {
  MiniMap,
  LocationStatusCard,
  SafeZoneCard,
  SectionHeader,
  FloatingSOS,
  SOSModal,
} from '@/components/senior';
import { useCompanionStore } from '@/store';

export default function SeniorLocationScreen() {
  const senior = useCompanionStore((state) => state.senior);
  const safeZone = useCompanionStore((state) => state.safeZone);
  const caregiver = useCompanionStore((state) => state.caregiver);

  const [isSharing, setIsSharing] = useState(true);
  const [sosVisible, setSosVisible] = useState(false);

  const handleToggleShare = () => {
    setIsSharing((prev) => {
      const next = !prev;
      Alert.alert(
        next ? 'Location Sharing Resumed' : 'Location Sharing Paused',
        next
          ? 'Sarah can now view your live GPS location.'
          : 'Location sharing is paused. Sarah will only be notified if an emergency SOS is triggered.'
      );
      return next;
    });
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Title style={styles.pageTitle}>Live Location</Title>
          <Body color={colors.textSecondary}>
            Current GPS tracking & safe zone status
          </Body>
        </View>

        {/* 1. Custom UI MiniMap Illustration (No SDK required) */}
        <MiniMap
          height={260}
          safeZoneName={safeZone.name || 'Greenwood Safe Zone'}
          address={senior.address || '420 Elm Street, Greenwood'}
          isSafe={safeZone.status === 'inside'}
        />

        {/* 2. Layered, Reassuring Safe Zone Stack (Point 7) */}
        <SafeZoneCard
          zoneName={safeZone.name || 'Greenwood Safe Zone'}
          caregiverName={caregiver.name || 'Sarah'}
          lastUpdated={safeZone.lastUpdated || 'Last updated 20 sec ago'}
          isSafe={safeZone.status === 'inside'}
        />

        {/* 3. Live GPS & Caregiver Sharing Card */}
        <SectionHeader title="Location Sharing" />
        <LocationStatusCard
          accuracy={safeZone.accuracy || 'High (±4m)'}
          lastUpdated={safeZone.lastUpdated || '20 sec ago'}
          isSharing={isSharing}
          caregiverName={caregiver.name || 'Sarah'}
        />

        <View style={styles.shareBtnWrap}>
          <Button
            label={isSharing ? 'Pause Location Sharing' : 'Resume Location Sharing'}
            onPress={handleToggleShare}
            variant={isSharing ? 'outline' : 'primary'}
            fullWidth
          />
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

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
  shareBtnWrap: {
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
