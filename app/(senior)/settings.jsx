/**
 * app/(senior)/settings.jsx
 *
 * Senior Settings Screen.
 * Renders simple, accessible toggle settings for:
 * - Notifications (Reminders, Caregiver alerts)
 * - Accessibility (High contrast, Large text)
 * - Bluetooth Companion Watch placeholder
 * - Location Sharing
 * - About WearCare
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
import { Title, Label } from '@/components/typography';
import { SectionHeader, SettingRow } from '@/components/senior';
import { useConnectionStore } from '@/store';

export default function SeniorSettingsScreen() {
  const router = useRouter();
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';

  const [notifications, setNotifications] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [locationSharing, setLocationSharing] = useState(true);
  const [bleSync, setBleSync] = useState(true);

  return (
    <Screen style={styles.screen}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backBtn}
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={colors.textPrimary}
          />
        </Pressable>
        <Title style={styles.headerTitle}>Settings</Title>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Notifications */}
        <SectionHeader title="Notifications" />
        <View style={styles.card}>
          <SettingRow
            icon="notifications"
            title="Caregiver Alerts"
            subtitle={`Notify ${caregiverName} when completing daily steps`}
            value={notifications}
            onValueChange={setNotifications}
          />
        </View>

        {/* 2. Accessibility */}
        <SectionHeader title="Accessibility" />
        <View style={styles.card}>
          <SettingRow
            icon="contrast"
            title="High Contrast Mode"
            subtitle="Enhance border visibility and text contrast"
            value={highContrast}
            onValueChange={(val) => {
              setHighContrast(val);
              Alert.alert(
                'High Contrast',
                val
                  ? 'High contrast mode enabled.'
                  : 'Default contrast mode restored.'
              );
            }}
          />
        </View>

        {/* 3. Bluetooth Placeholder */}
        <SectionHeader title="Bluetooth & Wearable" />
        <View style={styles.card}>
          <SettingRow
            icon="bluetooth"
            title="Background BLE Sync"
            subtitle="Continuous heart rate & fall detection sync"
            value={bleSync}
            onValueChange={setBleSync}
          />
        </View>

        {/* 4. Location */}
        <SectionHeader title="Location & Privacy" />
        <View style={styles.card}>
          <SettingRow
            icon="location"
            title="Live GPS Sharing"
            subtitle="Share real-time location with primary caregiver"
            value={locationSharing}
            onValueChange={setLocationSharing}
          />
        </View>

        {/* 5. About */}
        <View style={styles.aboutBox}>
          <Label color={colors.textSecondary}>
            WearCare v2.0 (Phase 2) • Senior Companion Architecture
          </Label>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    backgroundColor: colors.surface,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  placeholder: {
    width: 36,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '700',
  },
  subText: {
    fontSize: 13,
    marginTop: 2,
  },
  aboutBox: {
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
});
