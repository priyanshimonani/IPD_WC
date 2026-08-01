/**
 * components/caretaker/Dashboard/CurrentActivityCard/index.jsx
 *
 * Shows what the senior is currently doing (journey, resting, etc.).
 * Future: driven by GPS + BLE navigation service.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label, Caption } from '@/components/typography';

export default function CurrentActivityCard({
  activity = 'At Home',
  detail = 'Eleanor is resting at 420 Elm Street',
  eta = null,
  destination = null,
  icon = 'home',
  style,
}) {
  const isJourney = !!destination;

  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={24} color={colors.primaryBlue} />
        </View>
        <View style={styles.textWrap}>
          <Label style={styles.sectionLabel}>Current Activity</Label>
          <Title style={styles.activityText}>{activity}</Title>
          <Body style={styles.detailText} color={colors.textSecondary}>
            {detail}
          </Body>
        </View>
      </View>

      {isJourney && (
        <View style={styles.etaRow}>
          <View style={styles.etaItem}>
            <Caption style={styles.etaLabel}>Destination</Caption>
            <Body style={styles.etaValue}>{destination}</Body>
          </View>
          <View style={styles.etaDivider} />
          <View style={styles.etaItem}>
            <Caption style={styles.etaLabel}>ETA</Caption>
            <Body style={[styles.etaValue, { color: colors.primaryBlue }]}>
              {eta}
            </Body>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.divider,
    ...shadows.sm,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  iconWrap: {
    width: 48, height: 48, borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: spacing.md,
  },
  textWrap: { flex: 1 },
  sectionLabel: {
    textTransform: 'uppercase', letterSpacing: 0.8,
    fontWeight: '700', fontSize: 11, color: colors.primaryBlue, marginBottom: 2,
  },
  activityText: { fontSize: 18, fontWeight: '800', marginBottom: 2 },
  detailText: { fontSize: 13, lineHeight: 18 },
  etaRow: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
    alignItems: 'center',
  },
  etaItem: { flex: 1, alignItems: 'center' },
  etaLabel: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  etaValue: { fontWeight: '700', fontSize: 15 },
  etaDivider: { width: 1, height: 28, backgroundColor: colors.divider, marginHorizontal: spacing.sm },
});
