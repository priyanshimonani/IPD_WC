/**
 * app/(senior)/components/Location/SafeZoneCard/index.jsx
 *
 * Layered, deeply reassuring Safe Zone stack (Point 7).
 * Displays:
 *   ✓ Safe
 *   ↓
 *   Andheri West Safe Zone
 *   ↓
 *   Caregiver can see your location
 *   ↓
 *   Last updated 20 sec ago
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Heading, Body, Caption, Label } from '@/components/typography';

function ArrowDown() {
  return (
    <View style={styles.arrowWrap}>
      <Ionicons
        name="arrow-down"
        size={14}
        color={colors.primaryTeal}
        style={styles.arrowIcon}
      />
    </View>
  );
}

export default function SafeZoneCard({
  zoneName = 'Andheri West Safe Zone',
  caregiverName = 'Caregiver',
  lastUpdated = 'Last updated 20 sec ago',
  isSafe = true,
  style,
}) {
  const badgeColor = isSafe ? colors.primaryTeal : colors.warning;
  const badgeBg = isSafe ? colors.primaryTealLight : `${colors.warning}20`;

  return (
    <View style={[styles.card, style]}>
      {/* Step 1: ✓ Safe Badge */}
      <View style={[styles.safeBadge, { backgroundColor: badgeBg }]}>
        <Ionicons
          name={isSafe ? 'shield-checkmark' : 'warning'}
          size={20}
          color={badgeColor}
        />
        <Label style={[styles.safeBadgeText, { color: badgeColor }]}>
          {isSafe ? 'Safe' : 'Outside Safe Zone'}
        </Label>
      </View>

      <ArrowDown />

      {/* Step 2: Zone Name */}
      <View style={styles.layerBox}>
        <Ionicons
          name="home-outline"
          size={18}
          color={colors.primaryBlue}
          style={styles.layerIcon}
        />
        <Heading style={styles.layerTitle}>{zoneName}</Heading>
      </View>

      <ArrowDown />

      {/* Step 3: Caregiver Visibility Confirmation */}
      <View style={styles.layerBox}>
        <Ionicons
          name="eye-outline"
          size={18}
          color={colors.primaryTeal}
          style={styles.layerIcon}
        />
        <Body style={styles.layerText}>
          {caregiverName} can see your location
        </Body>
      </View>

      <ArrowDown />

      {/* Step 4: Timestamp Reassurance */}
      <View style={styles.timestampWrap}>
        <Ionicons
          name="time-outline"
          size={14}
          color={colors.textSecondary}
          style={styles.timeIcon}
        />
        <Caption style={styles.timestampText}>{lastUpdated}</Caption>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1.5,
    borderColor: `${colors.primaryTeal}40`,
    ...shadows.sm,
  },
  safeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  safeBadgeText: {
    fontSize: 16,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginLeft: spacing.sm,
  },
  arrowWrap: {
    marginVertical: 4,
  },
  arrowIcon: {
    opacity: 0.7,
  },
  layerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    width: '100%',
    justifyContent: 'center',
  },
  layerIcon: {
    marginRight: spacing.sm,
  },
  layerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  layerText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  timestampWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  timeIcon: {
    marginRight: 4,
  },
  timestampText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
