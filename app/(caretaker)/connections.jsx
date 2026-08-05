import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';
import { colors, spacing } from '@/theme';

export default function ConnectionsScreen() {
  const router = useRouter();

  return (
    <Screen style={styles.screen}>
      <View style={styles.container}>
        <Title>Connections</Title>

        <Body style={styles.subtitle}>
          Manage seniors connected to your WearCare account.
        </Body>

        <Button
  label="+ Add Loved One"
  onPress={() => router.push('/(caretaker)/connect-senior')}
  fullWidth
/>

      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },

  container: {
    flex: 1,
    padding: spacing.lg,
  },

  subtitle: {
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    color: colors.textSecondary,
  },
});