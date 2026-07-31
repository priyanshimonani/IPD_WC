/**
 * app/(senior)/components/Location/LocationMarker/index.jsx
 *
 * Reusable animated GPS location pin marker for WearCare UI Maps.
 * Features a pulsing outer circle and solid teal inner dot.
 */

import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '@/theme';

export default function LocationMarker({
  size = 48,
  color = colors.primaryTeal,
  style,
}) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.6, { duration: 1800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    opacity.value = withRepeat(
      withTiming(0.05, { duration: 1800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [scale, opacity]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const halfSize = size / 2;

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size },
        style,
      ]}
      accessibilityRole="image"
      accessibilityLabel="Current GPS Location Marker"
    >
      <Animated.View
        style={[
          styles.pulseRing,
          {
            width: size,
            height: size,
            borderRadius: halfSize,
            backgroundColor: color,
          },
          pulseStyle,
        ]}
      />
      <View
        style={[
          styles.innerCircle,
          {
            width: size * 0.45,
            height: size * 0.45,
            borderRadius: (size * 0.45) / 2,
            backgroundColor: color,
          },
        ]}
      >
        <View
          style={[
            styles.coreDot,
            {
              width: size * 0.18,
              height: size * 0.18,
              borderRadius: (size * 0.18) / 2,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseRing: {
    position: 'absolute',
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  coreDot: {
    backgroundColor: colors.surface,
  },
});
