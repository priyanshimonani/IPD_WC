/**
 * app/(senior)/profile.jsx
 *
 * Senior Profile Screen.
 * Displays:
 * - Senior personal & medical details
 * - Primary Caregiver / Emergency Contacts (Priya Sharma)
 * - Linked WearCare Watch placeholder
 * - Shortcut to App Settings
 */

import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/layout';
import {
  CaregiverCard,
  FloatingSOS,
  LinkedWearableCard,
  SectionHeader,
  SeniorDetailsCard,
} from '@/components/senior';
import { Body, Title } from '@/components/typography';
import { Button } from '@/components/ui';
import { authService } from '@/services/authService';
import { useAuthStore, useConnectionStore } from '@/store';
import { colors, radius, shadows, spacing } from '@/theme';

export default function SeniorProfileScreen() {
  const router = useRouter();
  const profile = useAuthStore((s) => s.profile);
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const loadConnectedCaregivers = useConnectionStore((s) => s.loadConnectedCaregivers);
  const caregiver = connectedCaregivers.length > 0 ? connectedCaregivers[0] : null;
  const fullName = profile?.full_name || '';

  React.useEffect(() => {
    loadConnectedCaregivers();
  }, []);
  const logout = useAuthStore((state) => state.logout);
const setRole = useAuthStore((state) => state.setRole);

  const handleLogout = (mode = 'logout') => {
  const title =
    mode === 'switch'
      ? 'Switch Account'
      : 'Log Out';

  const message =
  mode === 'switch'
    ? 'Switch to another WearCare account on this device?'
    : 'You will be signed out and returned to the Senior sign-in screen.';

  Alert.alert(
    title,
    message,
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: mode === 'switch' ? 'Switch' : 'Log Out',
        style: 'destructive',
        onPress: async () => {
  const result = await authService.logout();

  if (!result.success) {
    Alert.alert('Logout Failed', result.error);
    return;
  }

  logout();

  if (mode === 'switch') {
    router.replace('/(auth)/role-selection');
  } else {
    setRole('senior');
    router.replace('/(auth)/login');
  }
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
        </View>

        {/* Who this is, and the one thing a stranger may need: medical info */}
        <View style={styles.card}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{(fullName[0] || '?').toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Title style={styles.nameText}>{fullName || 'My profile'}</Title>
              <Body color={colors.textSecondary}>
                {`WearCare ID: ${profile?.wearcare_id || 'WC34FE74'}`}
              </Body>
            </View>
          </View>
          <Button
            label="My medical info"
            onPress={() => router.push('/(senior)/medical-info')}
            variant="primary"
            fullWidth
          />
        </View>


        {/* 2. Primary Caregiver & Emergency Contact */}
        <SectionHeader title="My Caregiver" />
        <CaregiverCard caregiver={caregiver} />

        <Button
  label={caregiver ? 'Manage caregivers' : 'Add a caregiver'}
  onPress={() => router.push('/(senior)/connections')}
  variant="outline"
  fullWidth
/>

        <View style={styles.btnSpacer} />
        <SectionHeader title="My Watch" />
        <Pressable
          onPress={() => router.push('/(senior)/ble-test')}
          accessibilityRole="button"
          accessibilityLabel="Open my watch"
        >
          <LinkedWearableCard />
        </Pressable>

        {/* 4. Settings Shortcut & Logout */}
        <View style={styles.buttonsWrap}>
  <Button
    label="Settings"
    onPress={() => router.push('/(senior)/settings')}
    variant="outline"
    fullWidth
  />

  <View style={styles.btnSpacer} />

  <Button
    label="Log Out"
    onPress={() => handleLogout('logout')}
    variant="ghost"
    fullWidth
  />
</View>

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
  nameText: { fontSize: 24, fontWeight: '800' },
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