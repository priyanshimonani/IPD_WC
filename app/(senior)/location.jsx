/**
 * app/(senior)/location.jsx
 *
 * Senior Companion Live Location Screen.
 * Renders custom UI map illustration, GPS status, safe zone card,
 * and caregiver location sharing toggle.
 *
 * No GPS SDK — all mock data. Future: replace with expo-location + Google Maps.
 */

import React, { useState, useEffect, useRef } from 'react';
import { View, ScrollView, StyleSheet, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body, Label, Caption } from '@/components/typography';
import { Button } from '@/components/ui';
import {
  MiniMap,
  LocationStatusCard,
  SafeZoneCard,
  SectionHeader,
  FloatingSOS,
  SOSModal,
} from '@/components/senior';
import { useCompanionStore, useConnectionStore } from '@/store';

function GPSStatusRow({ accuracy, lastUpdated }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.6, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <View style={gpsStyles.row}>
      <View style={gpsStyles.iconWrap}>
        <Animated.View style={[gpsStyles.pulse, { transform: [{ scale: pulseAnim }] }]} />
        <Ionicons name="wifi" size={20} color={colors.success} />
      </View>
      <View style={gpsStyles.textWrap}>
        <Label style={gpsStyles.label}>GPS Active</Label>
        <Caption style={gpsStyles.sub} color={colors.textSecondary}>
          Accuracy: {accuracy} • Updated {lastUpdated}
        </Caption>
      </View>
      <View style={gpsStyles.badge}>
        <Caption style={gpsStyles.badgeText}>Live</Caption>
      </View>
    </View>
  );
}

const gpsStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.success}10`,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: `${colors.success}30`,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${colors.success}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  pulse: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${colors.success}20`,
  },
  textWrap: { flex: 1 },
  label: { fontWeight: '700', color: colors.success, marginBottom: 2 },
  sub: { fontSize: 12 },
  badge: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgeText: { color: '#fff', fontWeight: '800', fontSize: 11 },
});

export default function SeniorLocationScreen() {
  const senior = useCompanionStore((s) => s.senior);
  const safeZone = useCompanionStore((s) => s.safeZone);
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';

  const [isSharing, setIsSharing] = useState(true);
  const [sosVisible, setSosVisible] = useState(false);

  const handleToggleShare = () => {
    setIsSharing((prev) => {
      const next = !prev;
      Alert.alert(
        next ? 'Location Sharing Resumed' : 'Location Sharing Paused',
        next
          ? `${caregiverName} can now see your live GPS location.`
          : `Sharing paused. ${caregiverName} will only be notified on emergency SOS.`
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
          <Title style={styles.pageTitle}>Location</Title>
          <Body color={colors.textSecondary}>
            Live safe zone status & GPS tracking
          </Body>
        </View>

        {/* GPS status row */}
        <GPSStatusRow
          accuracy={safeZone?.accuracy || 'High (±4m)'}
          lastUpdated={safeZone?.lastUpdated || '20 sec ago'}
        />

        {/* Custom map illustration */}
        <MiniMap
          height={260}
          safeZoneName={safeZone?.name || 'Greenwood Safe Zone'}
          address={senior?.address || '420 Elm Street, Greenwood'}
          isSafe={safeZone?.status === 'inside'}
        />

        {/* Safe zone status */}
        <SafeZoneCard
          zoneName={safeZone?.name || 'Greenwood Safe Zone'}
          caregiverName={caregiverName}
          lastUpdated={safeZone?.lastUpdated || '20 sec ago'}
          isSafe={safeZone?.status === 'inside'}
        />

        {/* Location sharing */}
        <SectionHeader title="Location Sharing" />
        <LocationStatusCard
          accuracy={safeZone?.accuracy || 'High (±4m)'}
          lastUpdated={safeZone?.lastUpdated || '20 sec ago'}
          isSharing={isSharing}
          caregiverName={caregiverName}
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
  header: { marginBottom: spacing.md },
  pageTitle: { fontSize: 30, fontWeight: '800', marginBottom: 2 },
  shareBtnWrap: { marginTop: spacing.sm, marginBottom: spacing.xl },
  bottomSpacer: { height: spacing.xl },
});
