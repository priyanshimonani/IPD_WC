/**
 * app/(auth)/register.jsx — Registration Screen
 *
 * Collects: full name, email, phone, password, confirm password, T&C consent.
 * On success, shows an inline success state (no navigation).
 * Role is read from authStore.
 */

import React, { useState } from 'react';
import { authService } from '@/services/authService';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '@/theme';
import { useAuthStore } from '@/store/authStore';
import { Button, Input, PasswordInput } from '@/components/ui';
import { AuthHeader, AuthCard } from '@/components/auth';
import { Screen } from '@/components/layout';
import { Heading, Title, Body, Caption } from '@/components/typography';

// ── Validation Helpers ─────────────────────────────────────────
const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
const isValidPhone = (p) => /^\+?[\d\s\-()]{7,15}$/.test(p.trim());

// ── Checkbox Row ───────────────────────────────────────────────
function CheckboxRow({ checked, onToggle, children }) {
  return (
    <Pressable
      style={styles.checkboxRow}
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Ionicons name="checkmark" size={13} color={colors.surface} />}
      </View>
      <View style={styles.checkboxTextWrap}>{children}</View>
    </Pressable>
  );
}

// ── Success State ──────────────────────────────────────────────
function SuccessState({ role }) {
  return (
    <View style={styles.successContainer}>
      <View style={styles.successIconWrap}>
        <Ionicons name="checkmark-circle" size={80} color={colors.success} />
      </View>
      <Title style={styles.successTitle}>Account Created!</Title>
      <Body style={styles.successBody}>
        Your WearCare{' '}
        {role === 'senior' ? 'Senior Citizen' : 'Caretaker'} account is ready.
        Sign in to get started.
      </Body>
      <View style={styles.successActions}>
        <Button
          label="Sign In Now"
          onPress={() => router.replace('/(auth)/login')}
          variant="primary"
          fullWidth
        />
      </View>
    </View>
  );
}

export default function RegisterScreen() {
  const role = useAuthStore((state) => state.role);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [errors, setErrors] = useState({});

  const roleTitle = role === 'senior' ? 'Senior Citizen' : 'Caretaker';
  const subtitle = `Create your ${roleTitle} account to begin.`;

  const validate = () => {
    const newErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!isValidPhone(phone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!password) {
      newErrors.password = 'Please create a password.';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the Terms & Privacy Policy.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCreateAccount = async () => {
  if (!validate()) return;

  setLoading(true);

  const result = await authService.register({
    fullName,
    email,
    phone,
    password,
    role,
  });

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
        <SuccessState role={role} />
      </Screen>
    );
  }

  return (
    <Screen backgroundColor={colors.background}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Auth Header */}
          <AuthHeader
            title="Create Account"
            subtitle={subtitle}
            roleLabel={roleTitle}
            onBack={() => router.back()}
          />

          {/* Form Card */}
          <AuthCard style={styles.formCard}>
            <Input
              label="Full Name"
              placeholder="Jane Smith"
              value={fullName}
              onChangeText={(t) => { setFullName(t); clearError('fullName'); }}
              error={errors.fullName}
              autoCapitalize="words"
              textContentType="name"
              returnKeyType="next"
              accessibilityLabel="Full name"
            />

            <Input
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChangeText={(t) => { setEmail(t); clearError('email'); }}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
              returnKeyType="next"
              accessibilityLabel="Email address"
            />

            <Input
              label="Phone Number"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChangeText={(t) => { setPhone(t); clearError('phone'); }}
              error={errors.phone}
              keyboardType="phone-pad"
              textContentType="telephoneNumber"
              returnKeyType="next"
              accessibilityLabel="Phone number"
            />

            <PasswordInput
              label="Password"
              placeholder="At least 8 characters"
              value={password}
              onChangeText={(t) => { setPassword(t); clearError('password'); }}
              error={errors.password}
              textContentType="newPassword"
              returnKeyType="next"
            />

            <PasswordInput
              label="Confirm Password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChangeText={(t) => { setConfirmPassword(t); clearError('confirmPassword'); }}
              error={errors.confirmPassword}
              textContentType="newPassword"
              returnKeyType="done"
              onSubmitEditing={handleCreateAccount}
            />

            {/* T&C Checkbox */}
            <CheckboxRow
              checked={agreedToTerms}
              onToggle={() => {
                setAgreedToTerms((p) => !p);
                clearError('terms');
              }}
            >
              <Text style={styles.termsText} allowFontScaling>
                I agree to the{' '}
                <Text style={styles.termsLink}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </CheckboxRow>
            {errors.terms && (
              <Text style={styles.termsError} allowFontScaling>
                {errors.terms}
              </Text>
            )}
          </AuthCard>

          {/* Create Account Button */}
          <View style={styles.actions}>
            <Button
              label="Create Account"
              onPress={handleCreateAccount}
              variant="primary"
              loading={loading}
              fullWidth
            />

            {/* Sign In link */}
            <View style={styles.signInRow}>
              <Body style={styles.signInText}>Already have an account? </Body>
              <Pressable
                onPress={() => router.replace('/(auth)/login')}
                accessibilityRole="link"
                accessibilityLabel="Sign in to existing account"
              >
                <Text style={styles.signInLink} allowFontScaling>
                  Sign in
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },

  formCard: {
    marginBottom: spacing.lg,
  },

  // Checkbox
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: radius.sm - 4,
    borderWidth: 1.5,
    borderColor: colors.disabled,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: colors.primaryBlue,
    borderColor: colors.primaryBlue,
  },
  checkboxTextWrap: {
    flex: 1,
  },
  termsText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  termsLink: {
    color: colors.primaryBlue,
    fontWeight: '600',
  },
  termsError: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
    marginLeft: 28,
  },

  // Actions
  actions: {
    gap: spacing.sm,
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  signInText: {
    fontSize: 14,
  },
  signInLink: {
    ...typography.body,
    fontSize: 14,
    color: colors.primaryBlue,
    fontWeight: '700',
  },

  // Success state
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  successIconWrap: {
    marginBottom: spacing.lg,
  },
  successTitle: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  successBody: {
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: spacing.xl,
  },
  successActions: {
    width: '100%',
  },
});
