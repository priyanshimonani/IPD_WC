/**
 * app/(senior)/components/Shared/FloatingSOS/index.jsx
 *
 * Floating Emergency SOS button for Senior Home and general screens.
 * Replaces with Bottom Emergency Bar during active navigation.
 *
 * SMOOTH UI UPGRADE:
 *   - Continuous subtle breathing pulse animation
 *   - Smooth spring scale down on press
 */

import React, { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows } from '@/theme';
import { Label } from '@/components/typography';

export default function FloatingSOS({ onPress, style }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1100,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        { transform: [{ scale: pulseAnim }] },
      ]}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Emergency SOS button. Tap to initiate emergency assistance."
      >
        <Ionicons name="warning" size={24} color={colors.surface} />
        <Label style={styles.text}>SOS</Label>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    zIndex: 100,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.error,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: radius.full,
    ...shadows.lg,
    elevation: 8,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.94 }],
  },
  text: {
    color: colors.surface,
    fontWeight: '800',
    fontSize: 16,
    marginLeft: 6,
    letterSpacing: 0.5,
  },
});
