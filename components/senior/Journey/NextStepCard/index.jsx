/**
 * app/(senior)/components/Journey/NextStepCard/index.jsx
 *
 * The Application's State Engine Driver (Point 2).
 * Answers: "What is the safest and most important thing the senior should do next?"
 *
 * SMOOTH UI UPGRADE:
 *   - Animated spring scale + opacity fade when step index changes
 *   - Smooth press feedback on CTA button & reset icon
 */

import React, { useEffect, useRef } from 'react';
import { View, Pressable, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '@/theme';
import { Title, Body, Label } from '@/components/typography';
import { Button } from '@/components/ui';
import { useCompanionStore } from '@/store';

export default function NextStepCard({ style, onActionPress }) {
  const currentStepIndex = useCompanionStore((state) => state.currentStepIndex);
  const steps = useCompanionStore((state) => state.steps);
  const advanceNextStep = useCompanionStore((state) => state.advanceNextStep);
  const resetDay = useCompanionStore((state) => state.resetDay);

  const step = steps[currentStepIndex] || steps[0];
  const isComplete = currentStepIndex >= steps.length - 1;

  // Smooth transition animations when changing steps
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;
  const prevStepRef = useRef(currentStepIndex);

  useEffect(() => {
    if (prevStepRef.current !== currentStepIndex) {
      fadeAnim.setValue(0);
      translateYAnim.setValue(8);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(translateYAnim, {
          toValue: 0,
          tension: 110,
          friction: 9,
          useNativeDriver: true,
        }),
      ]).start();
      prevStepRef.current = currentStepIndex;
    }
  }, [currentStepIndex, fadeAnim, translateYAnim]);

  const handleCTA = () => {
    if (onActionPress) {
      onActionPress(step);
    }
    if (isComplete) {
      resetDay();
    } else {
      advanceNextStep();
    }
  };

  return (
    <View style={[styles.card, style]} accessibilityRole="summary">
      <View style={styles.topRow}>
        <View style={styles.badgeRow}>
          <View style={styles.iconBox}>
            <Ionicons
              name={step.icon || 'star'}
              size={22}
              color={colors.primaryBlue}
            />
          </View>
          <Label style={styles.stepBadge} color={colors.primaryBlue}>
            Next Step • {step.time || 'Now'}
          </Label>
        </View>

        {/* Subtle Reset/Restart control for demo & testing */}
        <Pressable
          onPress={resetDay}
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetPressed,
          ]}
          accessibilityLabel="Reset daily journey to start"
          hitSlop={12}
        >
          <Ionicons name="refresh" size={18} color={colors.textSecondary} />
        </Pressable>
      </View>

      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
        }}
      >
        <Title style={styles.titleText}>{step.title}</Title>
        <Body style={styles.subtitleText} color={colors.textSecondary}>
          {step.subtitle}
        </Body>
      </Animated.View>

      <View style={styles.ctaWrap}>
        <Button
          label={
            isComplete
              ? 'Restart Day (Demo)'
              : step.actionLabel || 'Mark Complete'
          }
          onPress={handleCTA}
          variant="primary"
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderWidth: 2,
    borderColor: colors.primaryBlue,
    ...shadows.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  stepBadge: {
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '700',
    fontSize: 13,
  },
  resetButton: {
    padding: spacing.xs,
  },
  resetPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.92 }],
  },
  titleText: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: spacing.xs,
    lineHeight: 30,
  },
  subtitleText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  ctaWrap: {
    marginTop: spacing.xs,
  },
});
