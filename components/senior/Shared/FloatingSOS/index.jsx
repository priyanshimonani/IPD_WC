/**
 * app/(senior)/components/Shared/FloatingSOS/index.jsx
 *
 * Floating Emergency SOS button for Senior Home and general screens.
 * Replaces with Bottom Emergency Bar during active navigation.
 */

import React from 'react';
import { Pressable, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows } from '@/theme';
import { Label } from '@/components/typography';

export default function FloatingSOS({ onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel="Emergency SOS button. Tap to initiate emergency assistance."
    >
      <Ionicons name="warning" size={24} color={colors.surface} />
      <Label style={styles.text}>SOS</Label>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.error,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: radius.full,
    ...shadows.lg,
    elevation: 8,
    zIndex: 100,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  text: {
    color: colors.surface,
    fontWeight: '800',
    fontSize: 16,
    marginLeft: 6,
    letterSpacing: 0.5,
  },
});
