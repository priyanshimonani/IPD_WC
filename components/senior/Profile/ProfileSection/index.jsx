/**
 * components/senior/Profile/ProfileSection/index.jsx — Senior Profile Cards
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Subtitle, Body, Label, Caption } from '@/components/typography';

export function SeniorDetailsCard({ senior }) {
  return (
    <View style={styles.card}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarCircle}>
          <Title style={styles.avatarText}>
            {senior?.full_name ? senior.full_name[0] : 'S'}
          </Title>
        </View>
        <View style={styles.profileTextWrap}>
          <Title style={styles.nameText}>{senior?.full_name}</Title>
          <Caption color={colors.textSecondary}>
            Age {senior?.age} • Blood Type {senior?.bloodType}
          </Caption>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="home-outline" size={18} color={colors.textSecondary} />
        <Body style={styles.infoText}>{senior?.address}</Body>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="call-outline" size={18} color={colors.textSecondary} />
        <Body style={styles.infoText}>{senior?.phone}</Body>
      </View>

      <View style={styles.notesBox}>
        <Label style={styles.notesLabel}>Medical Notes</Label>
        <Body style={styles.notesText}>{senior?.medicalNotes}</Body>
      </View>
    </View>
  );
}

export function CaregiverCard({ caregiver }) {
  if (!caregiver) {
    return (
      <View style={[styles.card, { alignItems: 'center', paddingVertical: spacing.xl }]}>
        <Ionicons name="person-add-outline" size={48} color={colors.textSecondary} style={{ marginBottom: spacing.sm }} />
        <Title style={{ color: colors.textSecondary }}>No caregiver connected</Title>
        <Body color={colors.textSecondary} style={{ textAlign: 'center', marginTop: spacing.xs }}>
          Your caregiver will receive SOS alerts once connected.
        </Body>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.caregiverRow}>
        <View style={styles.caregiverIcon}>
          <Ionicons name="heart" size={22} color={colors.error} />
        </View>
        <View style={styles.caregiverText}>
          <Title style={styles.caregiverName}>{caregiver?.caregiver_name}</Title>
          <Caption color={colors.textSecondary}>
            {caregiver?.relationship}
          </Caption>
        </View>
        <View style={styles.statusBadge}>
          <Label style={styles.statusText}>Linked</Label>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="call-outline" size={18} color={colors.textSecondary} />
        <Body style={styles.infoText}>{caregiver?.caregiver_phone}</Body>
      </View>
    </View>
  );
}

export function LinkedWearableCard() {
  return (
    <View style={styles.card}>
      <View style={styles.deviceRow}>
        <Ionicons name="watch" size={32} color={colors.primaryBlue} />
        <View style={styles.deviceText}>
          <Subtitle style={styles.deviceName}>
            WearCare ESP32 Companion Watch
          </Subtitle>
          <Caption color={colors.primaryTeal}>
            Continuous BLE Health & GPS Syncing
          </Caption>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primaryBlueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    color: colors.primaryBlue,
    fontSize: 28,
    fontWeight: '700',
  },
  profileTextWrap: {
    flex: 1,
  },
  nameText: {
    fontSize: 22,
    marginBottom: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  infoText: {
    marginLeft: spacing.sm,
    color: colors.textPrimary,
    flex: 1,
  },
  notesBox: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  notesLabel: {
    color: colors.primaryTeal,
    marginBottom: 4,
    fontWeight: '700',
  },
  notesText: {
    color: colors.textPrimary,
    fontSize: 14,
  },
  caregiverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  caregiverIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${colors.error}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  caregiverText: {
    flex: 1,
  },
  caregiverName: {
    fontSize: 18,
    marginBottom: 2,
  },
  statusBadge: {
    backgroundColor: `${colors.success}15`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  statusText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '600',
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    marginBottom: 2,
  },
});
