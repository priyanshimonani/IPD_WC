/**
 * app/(auth)/welcome.jsx — WearCare Welcome Screen
 *
 * Creates trust before authentication begins.
 * Shows a healthcare illustration, a welcoming message,
 * and an optional "About WearCare" inline info panel.
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../theme';
import { Button } from '../../components/ui';
import { Heading, Body, Caption } from '../../components/typography';

// ── Healthcare Illustration ─────────────────────────────────────
function HealthIllustration() {
  return (
    <View style={styles.illustrationContainer}>
      {/* Background oval */}
      <View style={styles.illustrationBg} />

      {/* Main health card */}
      <View style={styles.mainCard}>
        <View style={styles.cardTopRow}>
          <View style={styles.cardIconWrap}>
            <Ionicons name="pulse" size={16} color={colors.primaryTeal} />
          </View>
          <Text style={styles.cardTitle} allowFontScaling>Health Status</Text>
          <View style={styles.statusDot} />
        </View>

        {/* Simplified pulse line */}
        <View style={styles.pulseRow}>
          <View style={styles.pulseLine} />
          <View style={styles.pulseUp} />
          <View style={styles.pulseDown} />
          <View style={styles.pulsePeak} />
          <View style={styles.pulseDown} />
          <View style={styles.pulseUp} />
          <View style={styles.pulseLine} />
        </View>

        <Text style={styles.cardSubtext} allowFontScaling>All vitals normal</Text>
      </View>

      {/* Floating heart rate card */}
      <View style={[styles.floatCard, styles.floatLeft]}>
        <Ionicons name="heart" size={18} color={colors.error} />
        <Text style={styles.floatValue} allowFontScaling>72</Text>
        <Text style={styles.floatUnit} allowFontScaling>bpm</Text>
      </View>

      {/* Floating protection card */}
      <View style={[styles.floatCard, styles.floatRight]}>
        <Ionicons name="shield-checkmark" size={18} color={colors.primaryTeal} />
        <Text style={[styles.floatValue, { color: colors.primaryTeal }]} allowFontScaling>Safe</Text>
      </View>
    </View>
  );
}

// ── Feature Row ────────────────────────────────────────────────
function FeatureItem({ icon, text }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconWrap}>
        <Ionicons name={icon} size={16} color={colors.primaryBlue} />
      </View>
      <Text style={styles.featureText} allowFontScaling>{text}</Text>
    </View>
  );
}

export default function WelcomeScreen() {
  const [showAbout, setShowAbout] = useState(false);
  const aboutHeight = useRef(new Animated.Value(0)).current;
  const aboutOpacity = useRef(new Animated.Value(0)).current;

  const toggleAbout = () => {
    const toHeight = showAbout ? 0 : 168;
    const toOpacity = showAbout ? 0 : 1;

    Animated.parallel([
      Animated.timing(aboutHeight, {
        toValue: toHeight,
        duration: 260,
        useNativeDriver: false,
      }),
      Animated.timing(aboutOpacity, {
        toValue: toOpacity,
        duration: 220,
        useNativeDriver: false,
      }),
    ]).start();

    setShowAbout((prev) => !prev);
  };

  return (
    <View style={styles.screen}>
      {/* Illustration */}
      <View style={styles.illustrationSection}>
        <HealthIllustration />
      </View>

      {/* Content Section */}
      <View style={styles.contentSection}>
        {/* Headline */}
        <Heading style={styles.heading}>Caring{'\n'}Made Simple.</Heading>
        <Body style={styles.body}>
          WearCare quietly monitors health and alerts caregivers when it matters most.
        </Body>

        {/* About WearCare inline panel */}
        <Animated.View
          style={[
            styles.aboutPanel,
            { height: aboutHeight, opacity: aboutOpacity },
          ]}
        >
          <View style={styles.aboutContent}>
            <FeatureItem
              icon="pulse"
              text="Continuous health monitoring via your wearable device"
            />
            <FeatureItem
              icon="notifications"
              text="Instant alerts to caregivers when anomalies are detected"
            />
            <FeatureItem
              icon="shield-checkmark"
              text="Secure, private — your health data belongs to you"
            />
            <Pressable onPress={toggleAbout} style={styles.gotItButton}>
              <Text style={styles.gotItText} allowFontScaling>Got it</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            label="Continue"
            onPress={() => router.push('/(auth)/role-selection')}
            variant="primary"
            fullWidth
          />

          {!showAbout && (
            <Pressable
              style={styles.aboutButton}
              onPress={toggleAbout}
              accessibilityRole="button"
              accessibilityLabel="Learn more about WearCare"
            >
              <Ionicons
                name="information-circle-outline"
                size={16}
                color={colors.primaryBlue}
              />
              <Text style={styles.aboutButtonText} allowFontScaling>
                About WearCare
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ── Illustration ───────────────────────────────────────────
  illustrationSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationContainer: {
    width: 300,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationBg: {
    position: 'absolute',
    width: 260,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.primaryTealLight,
  },

  // Main card
  mainCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    width: 200,
    ...shadows.md,
    zIndex: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardIconWrap: {
    marginRight: spacing.xs,
  },
  cardTitle: {
    ...typography.label,
    color: colors.textPrimary,
    flex: 1,
    fontWeight: '600',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },

  // Pulse line
  pulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 28,
    marginBottom: spacing.sm,
  },
  pulseLine: {
    flex: 1,
    height: 2,
    backgroundColor: colors.primaryTeal,
    borderRadius: 1,
  },
  pulseUp: {
    width: 2,
    height: 14,
    backgroundColor: colors.primaryTeal,
    borderRadius: 1,
    marginHorizontal: 1,
  },
  pulseDown: {
    width: 2,
    height: 8,
    backgroundColor: colors.primaryTeal,
    borderRadius: 1,
    marginHorizontal: 1,
    alignSelf: 'flex-end',
  },
  pulsePeak: {
    width: 2,
    height: 26,
    backgroundColor: colors.primaryTeal,
    borderRadius: 1,
    marginHorizontal: 1,
  },
  cardSubtext: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '600',
  },

  // Float cards
  floatCard: {
    position: 'absolute',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    ...shadows.sm,
    zIndex: 3,
  },
  floatLeft: {
    left: 0,
    top: 30,
  },
  floatRight: {
    right: 0,
    bottom: 30,
  },
  floatValue: {
    ...typography.label,
    fontWeight: '700',
    color: colors.textPrimary,
    marginLeft: 4,
  },
  floatUnit: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  // ── Content ────────────────────────────────────────────────
  contentSection: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  heading: {
    marginBottom: spacing.sm,
    lineHeight: 44,
  },
  body: {
    marginBottom: spacing.lg,
    lineHeight: 26,
  },

  // About panel
  aboutPanel: {
    overflow: 'hidden',
    borderRadius: radius.md,
    backgroundColor: colors.primaryBlueLight,
    marginBottom: spacing.md,
  },
  aboutContent: {
    padding: spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  featureIconWrap: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginTop: 1,
  },
  featureText: {
    ...typography.caption,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 18,
  },
  gotItButton: {
    alignSelf: 'flex-end',
    marginTop: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  gotItText: {
    ...typography.label,
    color: colors.primaryBlue,
    fontWeight: '700',
  },

  // Actions
  actions: {
    gap: spacing.sm,
  },
  aboutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  aboutButtonText: {
    ...typography.body,
    color: colors.primaryBlue,
    fontWeight: '500',
  },
});
