/**
 * app/(auth)/splash.jsx — WearCare Splash Screen
 *
 * First screen the user sees. Introduces the brand with a staggered
 * fade-in animation, then auto-navigates to the Welcome screen.
 *
 * Animation sequence:
 *   0ms    → Logo begins fading in
 *   300ms  → App name begins fading in
 *   650ms  → Tagline begins fading in
 *   2500ms → Navigate to Welcome (replace — no back gesture to splash)
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '@/theme';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';


// ── WearCare Logo Mark ─────────────────────────────────────────
function SplashLogo() {
  return (
    <View style={styles.logoWrapper}>
      {/* Outer glow ring */}
      <View style={styles.logoGlow} />
      {/* Main teal circle */}
      <View style={styles.logoCircle}>
        <Ionicons name="pulse" size={40} color={colors.surface} />
      </View>
    </View>
  );
}

export default function SplashScreen() {

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.85)).current;
  const login = useAuthStore((state) => state.login);

  useEffect(() => {
    // Staggered fade-in sequence
    Animated.sequence([
      // Logo: fade + scale in
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          damping: 16,
          stiffness: 150,
          useNativeDriver: true,
        }),
      ]),
      // App name
      Animated.timing(nameOpacity, {
        toValue: 1,
        duration: 400,
        delay: 50,
        useNativeDriver: true,
      }),
      // Tagline
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        delay: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate after 2600ms total
    const timer = setTimeout(async () => {
  // Check for an existing session
  const sessionResult = await authService.getSession();

  if (!sessionResult.success || !sessionResult.session) {
    router.replace('/(auth)/welcome');
    return;
  }

  // Fetch the user's profile
  const profileResult = await authService.getProfile(
    sessionResult.session.user.id
  );

  if (!profileResult.success || !profileResult.profile) {
    router.replace('/(auth)/welcome');
    return;
  }

  // Restore auth state
  login(
    sessionResult.session.user,
    sessionResult.session
  );

  // Navigate based on role
  if (profileResult.profile.role === 'caretaker') {
    router.replace('/(caretaker)/dashboard');
  } else {
    router.replace('/(senior)/home');
  }
}, 2600);

return () => clearTimeout(timer);
  }, [logoOpacity, logoScale, nameOpacity, taglineOpacity]);

  return (
    <View style={styles.screen}>
      {/* Background decorative circles */}
      <View style={styles.bgCircleTop} />
      <View style={styles.bgCircleBottom} />

      {/* Center content */}
      <View style={styles.center}>
        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <SplashLogo />
        </Animated.View>

        {/* App Name */}
        <Animated.Text
          style={[styles.appName, { opacity: nameOpacity }]}
          allowFontScaling
        >
          WearCare
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text
          style={[styles.tagline, { opacity: taglineOpacity }]}
          allowFontScaling
        >
          Your Trusted Health Companion
        </Animated.Text>
      </View>

      {/* Bottom brand mark */}
      <Animated.View
        style={[styles.bottomMark, { opacity: taglineOpacity }]}
      >
        <Text style={styles.bottomMarkText} allowFontScaling>
          Health monitoring, reimagined.
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Decorative background ──────────────────────────────────
  bgCircleTop: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.primaryTealLight,
    opacity: 0.6,
  },
  bgCircleBottom: {
    position: 'absolute',
    bottom: -100,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.primaryBlueLight,
    opacity: 0.5,
  },

  // ── Center content ─────────────────────────────────────────
  center: {
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: spacing.xl,
  },

  // ── Logo mark ──────────────────────────────────────────────
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryTeal,
    opacity: 0.15,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryTeal,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Text ───────────────────────────────────────────────────
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: spacing.sm,
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },

  // ── Bottom ─────────────────────────────────────────────────
  bottomMark: {
    position: 'absolute',
    bottom: spacing.xl,
  },
  bottomMarkText: {
    ...typography.caption,
    color: colors.disabled,
    textAlign: 'center',
  },
});
