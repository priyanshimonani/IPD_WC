/**
 * app/(senior)/components/Journey/DestinationCard/index.jsx
 *
 * Saved destination card for WearCare Journey & Destinations screens.
 * Displays place title, address, ETA badge, and quick action buttons
 * (Navigate, Edit, Remove).
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Caption, Label } from '@/components/typography';

export default function DestinationCard({
  title = 'Lokhandwala Health Clinic',
  address = 'Lokhandwala Complex, Andheri West',
  eta = '12 min',
  distance = '0.8 km',
  icon = 'medical',
  isHome = false,
  onNavigate,
  onEdit,
  onRemove,
  style,
}) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconWrap,
            isHome && styles.iconWrapHome,
          ]}
        >
          <Ionicons
            name={icon}
            size={22}
            color={isHome ? colors.primaryTeal : colors.primaryBlue}
          />
        </View>

        <View style={styles.textWrap}>
          <View style={styles.titleRow}>
            <Title style={styles.titleText}>{title}</Title>
            {isHome && (
              <View style={styles.homeBadge}>
                <Label style={styles.homeBadgeText}>Home Base</Label>
              </View>
            )}
          </View>
          <Body style={styles.addressText} color={colors.textSecondary}>
            {address}
          </Body>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.statsWrap}>
          {!!onNavigate && (
            <>
              <Ionicons
                name="walk-outline"
                size={16}
                color={colors.textSecondary}
              />
              <Caption style={styles.statText}>
                {distance} • {eta}
              </Caption>
            </>
          )}
        </View>

        <View style={styles.actionsWrap}>
          {onEdit && (
            <Pressable
              onPress={onEdit}
              style={styles.actionBtn}
              accessibilityLabel={`Edit ${title}`}
            >
              <Ionicons
                name="create-outline"
                size={18}
                color={colors.textSecondary}
              />
            </Pressable>
          )}

          {onRemove && !isHome && (
            <Pressable
              onPress={onRemove}
              style={styles.actionBtn}
              accessibilityLabel={`Remove ${title}`}
            >
              <Ionicons
                name="trash-outline"
                size={18}
                color={colors.error}
              />
            </Pressable>
          )}

          {onNavigate ? (
            <Pressable
              onPress={onNavigate}
              style={styles.navButton}
              accessibilityLabel={`Take me to ${title}`}
            >
              <Ionicons name="navigate" size={20} color={colors.surface} />
              <Label style={styles.navText}>Take me</Label>
            </Pressable>
          ) : (
            <Label style={styles.hereText}>You are here</Label>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  iconWrapHome: {
    backgroundColor: colors.primaryTealLight,
  },
  textWrap: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    fontSize: 16,
    fontWeight: '700',
    marginRight: spacing.sm,
  },
  homeBadge: {
    backgroundColor: colors.primaryTealLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  homeBadgeText: {
    color: colors.primaryTeal,
    fontSize: 11,
    fontWeight: '700',
  },
  addressText: {
    fontSize: 13,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
  },
  statsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    marginLeft: 6,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  actionsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtn: {
    padding: 8,
    marginRight: 6,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBlue,
    paddingHorizontal: spacing.lg,
    minHeight: 48,
    borderRadius: radius.full,
  },
  navText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: 17,
    marginLeft: 6,
  },
  hereText: {
    color: colors.primaryTeal,
    fontWeight: '700',
    fontSize: 16,
  },
});
