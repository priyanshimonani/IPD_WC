/**
 * components/senior/Shared/SettingRow/index.jsx — Reusable Setting Row with Switch
 */

import React from 'react';
import { View, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Subtitle, Body } from '@/components/typography';

export function SettingRow({ icon, title, subtitle, value, onValueChange }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={22} color={colors.primaryBlue} />
      </View>
      <View style={styles.textWrap}>
        <Subtitle style={styles.titleText}>{title}</Subtitle>
        {subtitle ? (
          <Body style={styles.subText} color={colors.textSecondary}>
            {subtitle}
          </Body>
        ) : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.disabled, true: colors.primaryBlue }}
        thumbColor={colors.surface}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryBlueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  textWrap: {
    flex: 1,
    marginRight: spacing.sm,
  },
  titleText: {
    fontSize: 16,
    marginBottom: 2,
  },
  subText: {
    fontSize: 13,
  },
});

export default SettingRow;
