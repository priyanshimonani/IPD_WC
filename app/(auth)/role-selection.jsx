/**
 * app/(auth)/role-selection.jsx — Role Selection Screen
 *
 * User picks their role before entering the authentication flow.
 * Role is stored globally in authStore (no router params).
 *
 * Flow:
 *   Select role → Continue button enables → authStore.setRole() → router.push('/login')
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui';
import { RoleCard } from '../../components/auth';
import { Heading, Body, Caption } from '../../components/typography';
import { Screen, PageContainer } from '../../components/layout';

const ROLES = [
  {
    id: 'senior',
    icon: 'person',
    title: 'Senior Citizen',
    description: 'Monitor my health and stay connected with my caregiver.',
  },
  {
    id: 'caretaker',
    icon: 'shield-checkmark',
    title: 'Caretaker',
    description: 'Support and monitor a loved one remotely.',
  },
];

export default function RoleSelectionScreen() {
  const [selectedRole, setSelectedRole] = useState(null);
  const setRole = useAuthStore((state) => state.setRole);

  const handleContinue = () => {
    if (!selectedRole) return;
    setRole(selectedRole);
    router.push('/(auth)/login');
  };

  return (
    <Screen backgroundColor={colors.background}>
      <PageContainer>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoMark}>
            <Ionicons name="pulse" size={20} color={colors.surface} />
          </View>
          <Caption style={styles.logoLabel} color={colors.textSecondary}>
            WearCare
          </Caption>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Heading>Continue as</Heading>
          <Body style={styles.subtitle}>
            Choose how you'll be using WearCare. You can always switch later.
          </Body>
        </View>

        {/* Role Cards */}
        <View style={styles.cards}>
          {ROLES.map((role) => (
            <RoleCard
              key={role.id}
              icon={role.icon}
              title={role.title}
              description={role.description}
              selected={selectedRole === role.id}
              onPress={() => setSelectedRole(role.id)}
            />
          ))}
        </View>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Continue Button */}
        <Button
          label="Continue"
          onPress={handleContinue}
          variant="primary"
          disabled={!selectedRole}
          fullWidth
          accessibilityHint={
            selectedRole
              ? `Continue as ${selectedRole === 'senior' ? 'Senior Citizen' : 'Caretaker'}`
              : 'Please select a role to continue'
          }
        />

        {/* Privacy note */}
        <View style={styles.privacyRow}>
          <Ionicons name="lock-closed" size={12} color={colors.disabled} />
          <Caption style={styles.privacyText}>
            Your data is encrypted and never shared without consent.
          </Caption>
        </View>
      </PageContainer>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryTeal,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  logoLabel: {
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  titleSection: {
    marginBottom: spacing.xl,
  },
  subtitle: {
    marginTop: spacing.sm,
    lineHeight: 24,
  },

  cards: {
    gap: spacing.md,
  },

  spacer: {
    flex: 1,
    minHeight: spacing.xxl,
  },

  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  privacyText: {
    textAlign: 'center',
    flex: 1,
  },
});
