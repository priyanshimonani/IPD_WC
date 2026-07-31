/**
 * app/(senior)/components/Home/GreetingCard/index.jsx
 *
 * Reusable greeting header for Senior Home.
 * Displays a warm greeting with the senior's name, current date,
 * and reserves space for an accessible microphone affordance
 * (Voice Readiness design — Point 10).
 */

import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Heading, Caption } from '@/components/typography';

export default function GreetingCard({
  name = 'Eleanor',
  onVoicePress,
  style,
}) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const getGreetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.textWrap}>
        <Caption style={styles.date} color={colors.textSecondary}>
          {today}
        </Caption>
        <Heading style={styles.greeting}>
          {getGreetingTime()},{'\n'}
          {name}.
        </Heading>
      </View>

      {/* Reserved Voice Readiness Microphone Space (Point 10) */}
      <Pressable
        style={styles.micButton}
        onPress={onVoicePress}
        accessibilityRole="button"
        accessibilityLabel="Voice assistant ready. Tap to use future voice commands like Take me home or Call Sarah."
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <View style={styles.micCircle}>
          <Ionicons
            name="mic-outline"
            size={22}
            color={colors.primaryBlue}
          />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  date: {
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  greeting: {
    lineHeight: 38,
  },
  micButton: {
    marginLeft: spacing.md,
    marginTop: spacing.xs,
  },
  micCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.primaryBlue,
  },
});
