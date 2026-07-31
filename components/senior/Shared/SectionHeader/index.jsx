/**
 * app/(senior)/components/Shared/SectionHeader/index.jsx
 *
 * Reusable section header with title, optional subtitle, and right CTA.
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';
import { Title, Subtitle, Caption } from '@/components/typography';

export default function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  style,
}) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.textWrap}>
        <Title style={styles.titleText}>{title}</Title>
        {subtitle ? (
          <Subtitle style={styles.subtitleText}>{subtitle}</Subtitle>
        ) : null}
      </View>

      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          style={styles.actionBtn}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
        >
          <Caption style={styles.actionText}>{actionLabel}</Caption>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  titleText: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitleText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  actionBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  actionText: {
    color: colors.primaryBlue,
    fontWeight: '700',
    fontSize: 14,
  },
});
