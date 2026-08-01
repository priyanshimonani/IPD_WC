/**
 * components/senior/Journey/AudioGuidanceToggle/index.jsx
 *
 * Audio guidance ON/OFF toggle for active journey mode.
 * UI-only — stores state locally via prop.
 * Future integration: TTS / Text-to-Speech will read turn instructions
 * when isEnabled=true.
 *
 * ESP32 integration note: future BLE audio signal will also respect this flag.
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Subtitle, Caption } from '@/components/typography';

export default function AudioGuidanceToggle({
  isEnabled = true,
  onToggle,
  style,
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.row,
        isEnabled && styles.rowActive,
        pressed && styles.rowPressed,
        style,
      ]}
      onPress={onToggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: isEnabled }}
      accessibilityLabel={`Audio guidance is currently ${isEnabled ? 'on' : 'off'}. Tap to ${isEnabled ? 'turn off' : 'turn on'}.`}
    >
      {/* Icon */}
      <View style={[styles.iconWrap, isEnabled && styles.iconWrapActive]}>
        <Ionicons
          name={isEnabled ? 'volume-high' : 'volume-mute'}
          size={24}
          color={isEnabled ? colors.primaryBlue : colors.textSecondary}
        />
      </View>

      {/* Labels */}
      <View style={styles.textWrap}>
        <Subtitle style={styles.label}>Audio Guidance</Subtitle>
        <Caption style={styles.sub} color={colors.textSecondary}>
          {isEnabled
            ? 'Turn-by-turn instructions spoken aloud'
            : 'Voice guidance is muted'}
        </Caption>
      </View>

      {/* Status pill */}
      <View style={[styles.pill, isEnabled ? styles.pillOn : styles.pillOff]}>
        <Ionicons
          name={isEnabled ? 'checkmark' : 'close'}
          size={13}
          color="#fff"
        />
        <Caption style={styles.pillText}>{isEnabled ? 'ON' : 'OFF'}</Caption>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.divider,
    ...shadows.sm,
  },
  rowActive: {
    borderColor: colors.primaryBlue,
    backgroundColor: colors.primaryBlueLight,
  },
  rowPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  iconWrapActive: {
    backgroundColor: colors.surface,
  },
  textWrap: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  sub: {
    fontSize: 12,
    lineHeight: 16,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
    gap: 3,
    marginLeft: spacing.sm,
  },
  pillOn: {
    backgroundColor: colors.primaryBlue,
  },
  pillOff: {
    backgroundColor: colors.textSecondary,
  },
  pillText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 11,
  },
});
