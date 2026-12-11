/**
 * components/senior/Journey/ArrivalCard/index.jsx
 *
 * Arrival celebration card shown when the senior reaches their destination.
 * Triggered by ESP32 'D' (Destination) command in active journey mode.
 *
 * Future-ready: animates in with a scale + opacity spring.
 */

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Heading, Title, Body } from '@/components/typography';
import { useConnectionStore } from '@/store';
import { Button } from '@/components/ui';

export default function ArrivalCard({
  destinationName = 'Lokhandwala Clinic',
  onReturnHome,
  onFinish,
  style,
}) {
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  return (
    <Animated.View
      style={[
        styles.card,
        style,
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
      ]}
    >
      {/* Celebration icon */}
      <View style={styles.iconCircle}>
        <Ionicons name="checkmark-circle" size={64} color={colors.success} />
      </View>

      {/* Celebration text */}
      <Heading style={styles.heading}>You've Arrived!</Heading>
      <Title style={styles.destName} numberOfLines={2}>
        {destinationName}
      </Title>
      <Body style={styles.subText} color={colors.textSecondary}>
        Great job! {caregiverName} has been notified you arrived safely.
      </Body>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Actions */}
      <View style={styles.actions}>
        <Button
          label="🏠  Return Home"
          onPress={onReturnHome}
          variant="primary"
          fullWidth
        />
        <View style={{ height: spacing.sm }} />
        <Button
          label="Finish Journey"
          onPress={onFinish}
          variant="outline"
          fullWidth
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: `${colors.success}50`,
    ...shadows.lg,
  },
  iconCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: `${colors.success}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.success,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  destName: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  subText: {
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.divider,
    marginBottom: spacing.lg,
  },
  actions: {
    width: '100%',
  },
});
