/**
 * app/(auth)/login.jsx — Login Screen
 *
 * Dynamic title reads role from authStore (no router params).
 * "← Senior/Caretaker" badge navigates back to role-selection.
 * "Change Role" text button replaces current route with role-selection.
 *
 * Validates email format and required fields inline before submission.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '@/theme';
import { useAuthStore } from '@/store/authStore';
import { Button, Input, PasswordInput } from '@/components/ui';
import { AuthHeader, AuthCard } from '@/components/auth';
import { Screen, PageContainer } from '@/components/layout';
import { Body } from '@/components/typography';
import { authService } from '@/services/authService';

// ── Email Validation ───────────────────────────────────────────
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

// ── Demo accounts (dev only, set in .env) ──────────────────────
const DEMO_ACCOUNTS = [
  {
    role: 'senior',
    label: 'Senior',
    icon: 'person-outline',
    email: process.env.EXPO_PUBLIC_DEMO_SENIOR_EMAIL,
    password: process.env.EXPO_PUBLIC_DEMO_SENIOR_PASSWORD,
  },
  {
    role: 'caretaker',
    label: 'Caretaker',
    icon: 'heart-outline',
    email: process.env.EXPO_PUBLIC_DEMO_CARETAKER_EMAIL,
    password: process.env.EXPO_PUBLIC_DEMO_CARETAKER_PASSWORD,
  },
].filter((acc) => acc.email && acc.password);

// ── Custom Checkbox Row ────────────────────────────────────────
function CheckboxRow({ checked, onToggle, label }) {
  return (
    <Pressable
      style={styles.checkboxRow}
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && (
          <Ionicons name="checkmark" size={13} color={colors.surface} />
        )}
      </View>
      <Text style={styles.checkboxLabel} allowFontScaling>
        {label}
      </Text>
    </Pressable>
  );
}

export default function LoginScreen() {
  const role = useAuthStore((state) => state.role);
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const roleName = role === 'senior' ? 'Senior' : role === 'caretaker' ? 'Caretaker' : '';
  const subtitle =
    role === 'senior'
      ? 'Sign in to monitor your health'
      : 'Sign in to support your loved one';

  const validate = () => {
    let valid = true;

    if (!email.trim()) {
      setEmailError('Please enter your email address.');
      valid = false;
    } else if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Please enter your password.');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      valid = false;
    } else {
      setPasswordError('');
    }

    return valid;
  };

  const handleLogin = async (demo) => {
  // demo = { email, password } from the dev-only quick login; skips form validation.
  if (!demo && !validate()) return;

  setLoading(true);

  const result = await authService.login(demo ?? {
    email,
    password,
  });

  setLoading(false);

  if (!result.success) {
    alert(result.error);
    return;
  }

  login(result.user, result.session);

  if (result.profile.role === 'caretaker') {
    router.replace('/(caretaker)/dashboard');
  } else {
    router.replace('/(senior)/home');
  }
};

  const handleChangeRole = () => {
    router.replace('/(auth)/role-selection');
  };

  return (
    <Screen backgroundColor={colors.background}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <PageContainer>
          {/* Auth Header */}
          <AuthHeader
            title="Welcome Back"
            subtitle={subtitle}
            roleLabel={roleName}
            onBack={handleChangeRole}
          />

          {/* Change Role Link */}
          <Pressable
            style={styles.changeRoleRow}
            onPress={handleChangeRole}
            accessibilityRole="button"
            accessibilityLabel="Change selected role"
          >
            <Text style={styles.changeRoleText} allowFontScaling>
              Not a {roleName}?{' '}
              <Text style={styles.changeRoleLink}>Change Role</Text>
            </Text>
          </Pressable>

          {/* Form Card */}
          <AuthCard style={styles.formCard}>
            <Input
              label="Email Address"
              placeholder="you@example.com"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (emailError) setEmailError('');
              }}
              error={emailError}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
              returnKeyType="next"
              accessibilityLabel="Email address"
            />

            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (passwordError) setPasswordError('');
              }}
              error={passwordError}
              returnKeyType="done"
              onSubmitEditing={() => handleLogin()}
            />

            {/* Remember Me + Forgot Password row */}
            <View style={styles.rememberRow}>
              <CheckboxRow
                checked={rememberMe}
                onToggle={() => setRememberMe((prev) => !prev)}
                label="Remember me"
              />
              <Pressable
                onPress={() => router.push('/(auth)/forgot-password')}
                accessibilityRole="link"
                accessibilityLabel="Forgot password"
              >
                <Text style={styles.forgotText} allowFontScaling>
                  Forgot password?
                </Text>
              </Pressable>
            </View>
          </AuthCard>

          {/* Sign In Button */}
          <View style={styles.actions}>
            <Button
              label="Sign In"
              onPress={() => handleLogin()}
              variant="primary"
              loading={loading}
              fullWidth
            />

            {/* Dev-only quick login: accounts come from .env, never shipped in release builds */}
            {__DEV__ && DEMO_ACCOUNTS.length > 0 && (
              <View style={styles.demoBox}>
                <Text style={styles.demoTitle}>Demo quick login</Text>
                <View style={styles.demoRow}>
                  {DEMO_ACCOUNTS.map((acc) => (
                    <Pressable
                      key={acc.role}
                      style={styles.demoButton}
                      disabled={loading}
                      onPress={() => {
                        setEmail(acc.email);
                        setPassword(acc.password);
                        useAuthStore.setState({ role: acc.role });
                        handleLogin({ email: acc.email, password: acc.password });
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`Sign in as demo ${acc.label}`}
                    >
                      <Ionicons name={acc.icon} size={18} color={colors.primaryBlue} />
                      <Text style={styles.demoButtonText}>{acc.label}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Create Account */}
            <View style={styles.createAccountRow}>
              <Body style={styles.createAccountText}>
                Don't have an account?{' '}
              </Body>
              <Pressable
                onPress={() => router.push('/(auth)/register')}
                accessibilityRole="link"
                accessibilityLabel="Create a new account"
              >
                <Text style={styles.createAccountLink} allowFontScaling>
                  Create one
                </Text>
              </Pressable>
            </View>
          </View>
        </PageContainer>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },

  changeRoleRow: {
    marginBottom: spacing.lg,
    marginTop: -spacing.sm,
  },
  changeRoleText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  changeRoleLink: {
    color: colors.primaryBlue,
    fontWeight: '600',
  },

  formCard: {
    marginBottom: spacing.lg,
  },

  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  checkboxChecked: {
    backgroundColor: colors.primaryBlue,
    borderColor: colors.primaryBlue,
  },
  checkboxLabel: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  forgotText: {
    ...typography.caption,
    color: colors.primaryBlue,
    fontWeight: '600',
  },

  actions: {
    gap: spacing.sm,
  },
  demoBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.primaryBlue,
    borderRadius: radius.md,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  demoTitle: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  demoRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  demoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  demoButtonText: {
    ...typography.caption,
    color: colors.primaryBlue,
    fontWeight: '700',
  },
  createAccountRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  createAccountText: {
    fontSize: 14,
  },
  createAccountLink: {
    ...typography.body,
    fontSize: 14,
    color: colors.primaryBlue,
    fontWeight: '700',
  },
});
