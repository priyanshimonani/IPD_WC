/**
 * app/(senior)/components/Shared/EmptyState/index.jsx
 *
 * Friendly empty state message when a list or section has no items.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Subtitle, Body } from '@/components/typography';
import { Button } from '@/components/ui';

export default function EmptyState({
  icon = 'information-circle-outline',
  title = 'No items found',
  subtitle = 'Everything is up to date.',
  actionLabel,
  onActionPress,
  style,
}) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={32} color={colors.primaryBlue} />
      </View>
      <Subtitle style={styles.title}>{title}</Subtitle>
      {subtitle ? (
        <Body style={styles.subtitle} color={colors.textSecondary}>
          {subtitle}
        </Body>
      ) : null}
      {actionLabel && onActionPress ? (
        <View style={styles.actionWrap}>
          <Button
            label={actionLabel}
            onPress={onActionPress}
            variant="outline"
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginVertical: spacing.md,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 240,
  },
  actionWrap: {
    marginTop: spacing.md,
  },
});
