/**
 * app/(auth)/forgot-password.jsx — Forgot Password Screen
 *
 * Single email input + Send Reset Link button.
 * On success, transitions to an inline confirmation state.
 * No navigation — everything happens on this single screen.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '@/theme';
import { Button, Input } from '@/components/ui';
import { AuthHeader, AuthCard } from '@/components/auth';
import { Screen, PageContainer } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { authService } from '@/services/authService';

// ── Email Validation ───────────────────────────────────────────
const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

// ── Success State ──────────────────────────────────────────────
function SuccessState({ email }) {
  return (
    <View style={styles.successContainer}>
      {/* Envelope icon */}
      <View style={styles.successIconWrap}>
        <View style={styles.successIconBg}>
          <Ionicons name="mail-open" size={48} color={colors.primaryBlue} />
        </View>
      </View>

      <Title style={styles.successTitle}>Check Your Inbox</Title>

      <Body style={styles.successBody}>
        We've sent a password reset link to{' '}
        <Text style={styles.emailHighlight}>{email}</Text>.{'\n'}
        Check your inbox and follow the link to reset your password.
      </Body>

      <Body style={styles.spamNote}>
        Don't see it? Check your spam folder.
      </Body>

      <View style={styles.successActions}>
        <Button
          label="Back to Sign In"
          onPress={() => router.replace('/(auth)/login')}
          variant="primary"
          fullWidth
        />
        <Button
          label="Try a different email"
          onPress={() => {}}
          variant="ghost"
          fullWidth
        />
      </View>
    </View>
  );
}

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSend = async () => {
  if (!email.trim()) {
    setEmailError('Please enter your email address.');
    return;
  }

  if (!isValidEmail(email)) {
    setEmailError('Please enter a valid email address.');
    return;
  }

  setEmailError('');
  setLoading(true);

  const result = await authService.sendPasswordReset(email.trim());

  setLoading(false);

  if (!result.success) {
    alert(result.error);
    return;
  }

  setIsSuccess(true);
};

  if (isSuccess) {
    return (
      <Screen backgroundColor={colors.background}>
        <SuccessState email={email.trim()} />
      </Screen>
    );
  }

  return (
    <Screen backgroundColor={colors.background}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <PageContainer>
          {/* Auth Header */}
          <AuthHeader
            title="Reset Password"
            subtitle="Enter your email address and we'll send you a link to reset your password."
            roleLabel="Sign In"
            onBack={() => router.back()}
          />

          {/* Form Card */}
          <AuthCard style={styles.formCard}>
            <Input
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                if (emailError) setEmailError('');
              }}
              error={emailError}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
              returnKeyType="send"
              onSubmitEditing={handleSend}
              accessibilityLabel="Email address for password reset"
              accessibilityHint="We'll send a reset link to this address"
            />
          </AuthCard>

          {/* Send Button */}
          <View style={styles.actions}>
            <Button
              label="Send Reset Link"
              onPress={handleSend}
              variant="primary"
              loading={loading}
              fullWidth
            />

            <Pressable
              style={styles.backRow}
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Return to sign in"
            >
              <Ionicons name="arrow-back" size={16} color={colors.textSecondary} />
              <Text style={styles.backText} allowFontScaling>
                Return to Sign In
              </Text>
            </Pressable>
          </View>
        </PageContainer>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },

  formCard: {
    marginBottom: spacing.lg,
  },

  actions: {
    gap: spacing.sm,
  },
  backRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  backText: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 14,
  },

  // Success state
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  successIconWrap: {
    marginBottom: spacing.xl,
  },
  successIconBg: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryBlueLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successTitle: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  successBody: {
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: spacing.sm,
  },
  emailHighlight: {
    color: colors.primaryBlue,
    fontWeight: '600',
  },
  spamNote: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.disabled,
    marginBottom: spacing.xl,
  },
  successActions: {
    width: '100%',
    gap: spacing.sm,
  },
});
