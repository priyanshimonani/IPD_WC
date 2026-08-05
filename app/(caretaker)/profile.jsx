/**
 * app/(caretaker)/profile.jsx
 *
 * Caregiver Profile & Settings screen.
 * Personal details, relationship, notification preferences, logout.
 */

import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Switch, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body, Label, Caption } from '@/components/typography';
import { SectionHeader } from '@/components/senior';
import {
  useCaregiverStore,
  useAuthStore,
  useConnectionStore,
} from '@/store';
import { authService } from '@/services/authService';
import { connectionService } from '@/services';
import { Button } from '@/components/ui';

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={18} color={colors.primaryBlue} style={styles.infoIcon} />
      <View>
        <Caption style={styles.infoLabel}>{label}</Caption>
        <Body style={styles.infoValue}>{value}</Body>
      </View>
    </View>
  );
}

function ToggleRow({ icon, label, subtitle, value, onChange }) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleIcon}>
        <Ionicons name={icon} size={20} color={colors.primaryBlue} />
      </View>
      <View style={styles.toggleText}>
        <Body style={styles.toggleLabel}>{label}</Body>
        {subtitle && <Caption style={styles.toggleSub} color={colors.textSecondary}>{subtitle}</Caption>}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.divider, true: colors.primaryBlueLight }}
        thumbColor={value ? colors.primaryBlue : colors.disabled}
      />
    </View>
  );
}

export default function CaretakerProfileScreen() {
  const router = useRouter();
  const profile = useAuthStore((s) => s.profile);

  const caregiver = useCaregiverStore((s) => s.caregiver);
  const updateNotificationPrefs = useCaregiverStore((s) => s.updateNotificationPrefs);
  const logout = useAuthStore((s) => s.logout);

  const connectedSeniors = useConnectionStore(
  (s) => s.connectedSeniors
);

const loadConnectedSeniors = useConnectionStore(
  (s) => s.loadConnectedSeniors
);

  const [notifyOnSOS, setNotifyOnSOS] = useState(caregiver?.notifyOnSOS ?? true);
  const [notifyOnDeviation, setNotifyOnDeviation] = useState(caregiver?.notifyOnDeviation ?? true);
  const [notifyOnMissedMed, setNotifyOnMissedMed] = useState(caregiver?.notifyOnMissedMed ?? true);
  const [notifyOnLowBattery, setNotifyOnLowBattery] = useState(caregiver?.notifyOnLowBattery ?? true);

  useEffect(() => {
  loadConnectedSeniors();
}, []);

  const seniorName = connectedSeniors.length > 0 ? connectedSeniors[0].senior_name : 'your senior';

  const handleToggle = (key, value) => {
    updateNotificationPrefs({ [key]: value });
  };

  const handleLogout = () => {
  Alert.alert(
    'Log Out',
    'Are you sure you want to log out of WearCare?',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: async () => {
          const result = await authService.logout();

          if (!result.success) {
            Alert.alert('Logout Failed', result.error);
            return;
          }

          logout();

          router.replace('/(auth)/role-selection');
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
        {/* Profile hero */}
        <View style={styles.hero}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={colors.primaryBlue} />
          </View>
          <Title style={styles.heroName}>{profile?.full_name ?? 'Caregiver'}</Title>
          
          <Body color={colors.textSecondary}>{caregiver?.relationship}</Body>
        </View>

        {/* Personal details */}
        <SectionHeader title="Personal Details" />
        <View style={styles.infoCard}>
          <InfoRow icon="call" label="Phone" value= {profile?.phone ?? '-'} />
          <InfoRow icon="mail" label="Email" value= {profile?.email || '-'} />
          <InfoRow icon="people" label="Relationship" value={caregiver?.relationship} />
          <Button
  label="Connections"
  onPress={() => router.push('/(caretaker)/connections')}
  variant="outline"
  fullWidth
/>
        </View>

        {/* Notification prefs */}
        <SectionHeader title="Notification Preferences" />
        <View style={styles.card}>
          <ToggleRow
            icon="warning"
            label="SOS Alerts"
            subtitle={`Immediate SOS from ${seniorName}`}
            value={notifyOnSOS}
            onChange={(v) => { setNotifyOnSOS(v); handleToggle('notifyOnSOS', v); }}
          />
          <View style={styles.divider} />
          <ToggleRow
            icon="medkit"
            label="Missed Medication"
            subtitle={`When ${seniorName} skips a dose`}
            value={notifyOnMissedMed}
            onChange={(v) => { setNotifyOnMissedMed(v); handleToggle('notifyOnMissedMed', v); }}
          />
          <View style={styles.divider} />
          <ToggleRow
            icon="location"
            label="Safe Zone Alerts"
            subtitle={`When ${seniorName} leaves a safe zone`}
            value={notifyOnDeviation}
            onChange={(v) => { setNotifyOnDeviation(v); handleToggle('notifyOnDeviation', v); }}
          />
          <View style={styles.divider} />
          <ToggleRow
            icon="battery-dead"
            label="Low Battery Alerts"
            subtitle="Watch battery below 20%"
            value={notifyOnLowBattery}
            onChange={(v) => { setNotifyOnLowBattery(v); handleToggle('notifyOnLowBattery', v); }}
          />
          
        </View>

        
        

        {/* App info */}
        <SectionHeader title="About" />
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Body style={styles.aboutLabel}>WearCare Version</Body>
            <Caption color={colors.textSecondary}>1.0.0</Caption>
          </View>
          <View style={styles.divider} />
          <View style={styles.aboutRow}>
            <Body style={styles.aboutLabel}>Linked Senior</Body>
            <Caption color={colors.textSecondary}>
  {connectedSeniors.length
    ? connectedSeniors[0].senior_name
    : 'No senior connected'}
</Caption>
          </View>
        </View>

        {/* Logout */}
        <Pressable
          style={({ pressed }) => [styles.logoutBtn, pressed && { opacity: 0.75 }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Label style={styles.logoutText}>Logout</Label>
        </Pressable>

        <View style={{ height: 80 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 120 },
  hero: { alignItems: 'center', paddingVertical: spacing.xl, marginBottom: spacing.md },
  avatar: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: spacing.md, ...shadows.sm,
  },
  heroName: { fontSize: 26, fontWeight: '800', marginBottom: 4 },
  infoCard: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
  infoIcon: { marginRight: spacing.md, width: 24 },
  infoLabel: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.4, color: colors.textSecondary },
  infoValue: { fontWeight: '700', fontSize: 15 },
  card: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    marginBottom: spacing.md, overflow: 'hidden',
    borderWidth: 1, borderColor: colors.divider, ...shadows.sm,
  },
  toggleRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: spacing.md, paddingVertical: spacing.md, gap: spacing.md,
  },
  toggleIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center', alignItems: 'center',
  },
  toggleText: { flex: 1 },
  toggleLabel: { fontWeight: '700', fontSize: 15 },
  toggleSub: { fontSize: 12, marginTop: 1 },
  divider: { height: 1, backgroundColor: colors.divider, marginHorizontal: spacing.md },
  aboutRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: spacing.md,
  },
  aboutLabel: { fontWeight: '600', fontSize: 15 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, paddingVertical: spacing.lg,
    backgroundColor: colors.errorLight, borderRadius: radius.xl,
    marginTop: spacing.xs, borderWidth: 1, borderColor: `${colors.error}30`,
  },
  logoutText: { color: colors.error, fontWeight: '800', fontSize: 16 },
});
