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
import { View, ScrollView, StyleSheet, Alert, Animated, Pressable, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body, Label, Caption } from '@/components/typography';
import { Button } from '@/components/ui';
import {
  MiniMap,
  FloatingSOS,
} from '@/components/senior';
import { useAlertStore, useAuthStore, useCompanionStore, useConnectionStore } from '@/store';
import { DEMO_HOME } from '@/utils/demoLocation';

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

// Straight-line distance between two points, in km (haversine)
function distanceKm(a, b) {
  const R = 6371;
  const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
  const dLng = ((b.longitude - a.longitude) * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.latitude * Math.PI) / 180) * Math.cos((b.latitude * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export default function SeniorLocationScreen() {
  const router = useRouter();
  const senior = useCompanionStore((s) => s.senior);
  const safeZone = useCompanionStore((s) => s.safeZone);
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';

  const [isSharing, setIsSharing] = useState(true);
  // Dev-only demo switch: shows the "outside home area" state without walking anywhere.
  const [demoOutside, setDemoOutside] = useState(false);
  const profile = useAuthStore((st) => st.profile);
  const leftHomeAlertId = React.useRef(null);
  const addAlert = useAlertStore((st) => st.addAlert);
  const resolveAlert = useAlertStore((st) => st.resolveAlert);

  // Demo: leaving the home area also raises a Safe Zone alert on the caretaker side
  // (alerts live in the in-app store until Supabase realtime is wired).
  const toggleDemoOutside = () => {
    const goingOut = !demoOutside;
    setDemoOutside(goingOut);
    if (goingOut) {
      addAlert({
        id: (leftHomeAlertId.current = `alert_left_home_${Date.now()}`),
        type: 'out_of_zone',
        title: 'Left the home area',
        description: `${profile?.full_name?.split(' ')[0] || 'Kamala'} is about 1.3 km from home, near Oshiwara, Jogeshwari West.`,
        priority: 'high',
        seniorId: 'senior_eleanor',
        timestamp: new Date().toISOString(),
        isResolved: false,
        resolvedAt: null,
        resolvedBy: null,
      });
    } else {
      if (leftHomeAlertId.current) resolveAlert(leftHomeAlertId.current);
    }
  };
  const isSafe = !demoOutside && safeZone?.status !== 'outside';
  // About 1.3 km north-east of home: far enough to look like real wandering
  const position = demoOutside
    ? { latitude: DEMO_HOME.latitude + 0.0095, longitude: DEMO_HOME.longitude + 0.0065 }
    : null;
  const kmFromHome = position ? distanceKm(DEMO_HOME, position) : 0;
  const caregiverPhone = connectedCaregivers[0]?.caregiver_phone;
  const destinations = useCompanionStore((s) => s.destinations);
  const startGuidance = useCompanionStore((s) => s.startGuidance);
  const handleGuideHome = () => {
    const home = destinations.find((d) => d.isHome) || destinations[0];
    startGuidance(home);
    router.push('/(senior)/journey');
  };
  const who = caregiverName === 'your caregiver' ? 'Your caregiver' : caregiverName;

  // Pausing hides the senior from their caregiver, so ask first; resuming needs no question.
  const handleToggleShare = () => {
    if (!isSharing) {
      setIsSharing(true);
      return;
    }
    Alert.alert(
      'Pause sharing?',
      `${who} will not see where you are. They will still be alerted if you press SOS.`,
      [
        { text: 'Keep sharing', style: 'cancel' },
        { text: 'Pause', style: 'destructive', onPress: () => setIsSharing(false) },
      ]
    );
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Title style={styles.pageTitle}>Where am I</Title>
          <Body color={colors.textSecondary}>You are here, right now</Body>
        </View>

        {/* Calm, locked map: one pin and the home area ring */}
        <MiniMap
          height={demoOutside ? 200 : 260}
          safeZoneName="Home area"
          address={demoOutside ? 'Near Oshiwara, Jogeshwari West' : senior?.address || 'Lotus Heights, Andheri West'}
          isSafe={isSafe}
          position={position}
        />

        {/* One plain status card instead of three technical ones */}
        <View style={[styles.statusCard, !isSafe && styles.statusCardWarn]}>
          <View style={[styles.statusIcon, { backgroundColor: isSafe ? colors.successLight : colors.warningLight }]}>
            <Ionicons
              name={isSafe ? 'shield-checkmark' : 'alert-circle'}
              size={36}
              color={isSafe ? colors.success : colors.warning}
            />
          </View>
          <Title style={styles.statusTitle}>{isSafe ? 'You are safe' : 'You are outside your home area'}</Title>
          <Body style={styles.statusLine}>
            {isSafe
              ? "You're inside your home area."
              : `About ${kmFromHome.toFixed(1)} km from home. ${who} has been told.`}
          </Body>
          {!isSafe && (
            <View style={styles.stepsWrap}>
              <Label style={styles.stepsTitle}>What to do now</Label>
              <Body style={styles.calmLine}>
                Stay calm. WearCare knows where you are.
              </Body>
              <Button label="Take me home" onPress={handleGuideHome} variant="primary" fullWidth />
              {!!caregiverPhone && (
                <Button
                  label={`Call ${who}`}
                  onPress={() => Linking.openURL(`tel:${caregiverPhone}`).catch(() => {})}
                  variant="outline"
                  fullWidth
                />
              )}
              <Body style={styles.sosHint}>Feeling unwell? Press the red SOS button.</Body>
            </View>
          )}
          <View style={styles.shareRow}>
            <Ionicons
              name={isSharing ? 'eye' : 'eye-off'}
              size={22}
              color={isSharing ? colors.primaryTeal : colors.textSecondary}
            />
            <Body style={styles.shareText}>
              {isSharing ? `${who} can see where you are.` : `${who} cannot see where you are.`}
            </Body>
          </View>
        </View>

        <Pressable onPress={handleToggleShare} style={styles.pauseLink} accessibilityRole="button">
          <Label style={styles.pauseText}>
            {isSharing ? 'Pause sharing' : 'Share my location again'}
          </Label>
        </Pressable>

        {__DEV__ && (
          <Pressable
            onPress={toggleDemoOutside}
            style={styles.demoBox}
            accessibilityRole="button"
          >
            <Label style={styles.demoText}>
              {demoOutside ? 'Demo: back inside home area' : 'Demo: step outside home area'}
            </Label>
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
  header: { marginBottom: spacing.md },
  pageTitle: { fontSize: 30, fontWeight: '800', marginBottom: 2 },
  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.successLight,
    gap: spacing.sm,
  },
  statusCardWarn: { borderColor: colors.warningLight },
  statusIcon: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  statusTitle: { fontSize: 26, fontWeight: '800', textAlign: 'center' },
  statusLine: { fontSize: 18, textAlign: 'center', color: colors.textSecondary },
  shareRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
  shareText: { fontSize: 17, flexShrink: 1 },
  stepsWrap: { alignSelf: 'stretch', gap: spacing.sm, marginTop: spacing.sm },
  stepsTitle: { fontSize: 18, fontWeight: '800', color: colors.textPrimary, textAlign: 'center' },
  calmLine: { fontSize: 17, textAlign: 'center', color: colors.textSecondary },
  sosHint: { fontSize: 16, textAlign: 'center', color: colors.error, fontWeight: '600' },
  demoBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.primaryBlue,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  demoText: { color: colors.primaryBlue, fontWeight: '700' },
  pauseLink: { alignSelf: 'center', paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
  pauseText: { color: colors.textSecondary, fontSize: 16, textDecorationLine: 'underline' },
  bottomSpacer: { height: spacing.xl },
});
