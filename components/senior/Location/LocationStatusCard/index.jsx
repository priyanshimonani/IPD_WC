/**
 * app/(senior)/components/Location/LocationStatusCard/index.jsx
 *
 * Reassuring GPS & location sharing status card for WearCare Location screen.
 * Displays GPS accuracy, last updated time, and caregiver sharing confirmation.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Caption, Label } from '@/components/typography';

export default function LocationStatusCard({
  accuracy = 'High (±4m)',
  lastUpdated = '20 sec ago',
  isSharing = true,
  caregiverName = 'Caregiver',
  style,
}) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.iconCircle}>
          <Ionicons
            name="location"
            size={22}
            color={colors.primaryBlue}
          />
        </View>

        <View style={styles.textWrap}>
          <Title style={styles.titleText}>Live GPS Tracking</Title>
          <Caption style={styles.updatedText}>
            Updated {lastUpdated} • {accuracy}
          </Caption>
        </View>

        <View
          style={[
            styles.statusBadge,
            isSharing ? styles.badgeActive : styles.badgePaused,
          ]}
        >
          <View
            style={[
              styles.dot,
              isSharing ? styles.dotActive : styles.dotPaused,
            ]}
          />
          <Label
            style={[
              styles.badgeText,
              isSharing ? styles.textActive : styles.textPaused,
            ]}
          >
            {isSharing ? 'Sharing' : 'Paused'}
          </Label>
        </View>
      </View>

      <View style={styles.footerRow}>
        <Ionicons
          name="people-outline"
          size={16}
          color={colors.textSecondary}
          style={styles.footerIcon}
        />
        <Body style={styles.footerText} color={colors.textSecondary}>
          {isSharing
            ? `${caregiverName} can view your location in real time`
            : 'Location sharing is currently paused'}
        </Body>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '700',
  },
  updatedText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
  badgeActive: {
    backgroundColor: colors.primaryTealLight,
  },
  badgePaused: {
    backgroundColor: colors.divider,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  dotActive: {
    backgroundColor: colors.primaryTeal,
  },
  dotPaused: {
    backgroundColor: colors.textSecondary,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  textActive: {
    color: colors.primaryTeal,
  },
  textPaused: {
    color: colors.textSecondary,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
  },
  footerIcon: {
    marginRight: spacing.sm,
  },
  footerText: {
    fontSize: 13,
    flex: 1,
  },
});
