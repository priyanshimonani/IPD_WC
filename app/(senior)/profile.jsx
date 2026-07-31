/**
 * app/(senior)/profile.jsx
 *
 * Senior Profile Screen.
 * Displays:
 * - Senior personal & medical details
 * - Primary Caregiver / Emergency Contacts (Sarah Vance)
 * - Linked WearCare Watch placeholder
 * - Shortcut to App Settings
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Subtitle, Body, Label, Caption } from '@/components/typography';
import { Button } from '@/components/ui';
import {
  SectionHeader,
  FloatingSOS,
  SOSModal,
  SeniorDetailsCard,
  CaregiverCard,
  LinkedWearableCard,
} from '@/components/senior';
import { useCompanionStore, useAuthStore } from '@/store';

export default function SeniorProfileScreen() {
  const router = useRouter();
  const senior = useCompanionStore((state) => state.senior);
  const caregiver = useCompanionStore((state) => state.caregiver);
  const logout = useAuthStore((state) => state.logout);

  const [sosVisible, setSosVisible] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Switch Role or Log Out',
      'Are you sure you want to log out of the Senior Experience?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            if (logout) logout();
            router.replace('/');
          },
        },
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
          <Title style={styles.pageTitle}>Profile</Title>
          <Body color={colors.textSecondary}>
            Personal details & emergency contacts
          </Body>
        </View>

        {/* 1. Personal Details Card */}
        <SeniorDetailsCard senior={senior} />

        {/* 2. Primary Caregiver & Emergency Contact */}
        <SectionHeader title="Primary Caregiver" />
        <CaregiverCard caregiver={caregiver} />

        {/* 3. Linked Wearable Placeholder */}
        <SectionHeader title="Linked Wearable" />
        <LinkedWearableCard />

        {/* 4. Settings Shortcut & Logout */}
        <View style={styles.buttonsWrap}>
          <Button
            label="App Settings"
            onPress={() => router.push('/(senior)/settings')}
            variant="outline"
            fullWidth
          />
          <View style={styles.btnSpacer} />
          <Button
            label="Log Out / Switch Role"
            onPress={handleLogout}
            variant="ghost"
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 24,
    color: colors.primaryBlue,
    fontWeight: '800',
  },
  profileTextWrap: {
    flex: 1,
  },
  nameText: {
    fontSize: 20,
    fontWeight: '700',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
  },
  notesBox: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
  },
  caregiverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  caregiverIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${colors.error}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  caregiverText: {
    flex: 1,
  },
  caregiverName: {
    fontSize: 16,
    fontWeight: '700',
  },
  statusBadge: {
    backgroundColor: colors.primaryTealLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  statusText: {
    color: colors.primaryTeal,
    fontWeight: '700',
    fontSize: 12,
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceText: {
    marginLeft: spacing.md,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '700',
  },
  buttonsWrap: {
    marginTop: spacing.md,
  },
  btnSpacer: {
    height: 12,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
