/**
 * components/ui/LoadingSpinner/index.jsx
 *
 * Animated rotating spinner for loading states.
 * Uses React Native Animated API — no external dependencies.
 *
 * Props:
 *   size    — Spinner diameter in dp (default: 32)
 *   color   — Spinner arc color (default: primaryBlue)
 *   style   — Container style override
 */

import React, { useRef, useEffect } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors } from '../../../theme';

export default function LoadingSpinner({
  size = 32,
  color = colors.primaryBlue,
  style,
}) {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, [rotateAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const borderWidth = Math.max(2, Math.round(size / 12));

  return (
    <View
      style={[styles.container, style]}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
    >
      <Animated.View
        style={[
          styles.spinner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth,
            borderTopColor: color,
            borderRightColor: `${color}40`,
            borderBottomColor: `${color}20`,
            borderLeftColor: `${color}60`,
            transform: [{ rotate }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinner: {
    // Dynamic styles applied inline above
  },
});
