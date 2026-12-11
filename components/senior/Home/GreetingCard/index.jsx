/**
 * components/senior/Home/GreetingCard/index.jsx
 *
 * Warm greeting header for Senior Home.
 * Displays time-appropriate greeting, senior name, and current date.
 * Reserved microphone affordance for future voice commands (Voice Readiness).
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '@/theme';
import { Heading, Caption } from '@/components/typography';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export default function GreetingCard({ name = '', onVoicePress, style }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.textWrap}>
        <Caption style={styles.date}>{today}</Caption>
        <Heading style={styles.greeting}>
          {getGreeting()}{name ? ',\n' : ''}
          {!!name && <Text style={styles.name}>{name}</Text>}
        </Heading>
      </View>

      {/* Voice microphone: shown only once voice commands exist (pass onVoicePress) */}
      {!!onVoicePress && (
      <Pressable
        style={styles.micButton}
        onPress={onVoicePress}
        accessibilityRole="button"
        accessibilityLabel="Voice assistant. Tap to speak commands like Take me home or Call Caregiver."
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Animated.View
          style={[styles.micPulse, { transform: [{ scale: pulseAnim }] }]}
        />
        <View style={styles.micCircle}>
          <Ionicons name="mic" size={24} color={colors.primaryBlue} />
        </View>
      </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    marginBottom: spacing.xs,
  },
  textWrap: {
    flex: 1,
    paddingRight: spacing.md,
  },
  date: {
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    color: colors.primaryTeal,
    marginBottom: spacing.xs,
    fontSize: 11,
  },
  greeting: {
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36,
    color: colors.textPrimary,
  },
  name: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.primaryBlue,
  },
  micButton: {
    marginTop: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
    height: 56,
  },
  micPulse: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: `${colors.primaryBlue}18`,
  },
  micCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primaryBlue,
  },
});
