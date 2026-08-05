import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button, Input } from '@/components/ui';
import { colors, spacing, radius } from '@/theme';
import { connectionService } from '@/services';

export default function ConnectSeniorScreen() {
  const router = useRouter();

  const [wearCareId, setWearCareId] = useState('');
  const [loading, setLoading] = useState(false);
  const [senior, setSenior] = useState(null);

  const handleSearch = async () => {
    if (!wearCareId.trim()) {
      Alert.alert('Enter WearCare ID');
      return;
    }

    setLoading(true);

    const result = await connectionService.findSeniorByWearCareId(
      wearCareId.trim().toUpperCase()
    );

    setLoading(false);

    if (!result.success) {
      Alert.alert('Senior Not Found', result.error);
      return;
    }

    setSenior(result.senior);
  };

  const handleSendRequest = async () => {
    if (!senior) return;

    setLoading(true);

    const result =
      await connectionService.sendConnectionRequest(senior.id);

    setLoading(false);

    if (!result.success) {
      Alert.alert('Unable to Send Request', result.error);
      return;
    }

    Alert.alert(
      'Request Sent',
      `${senior.full_name} will be notified to accept your request.`,
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <Screen style={styles.screen}>
      <View style={styles.container}>
        <Title>Connect to a Senior</Title>

        <Body style={styles.subtitle}>
          Ask your loved one for their WearCare ID.
        </Body>

        <Input
          label="WearCare ID"
          placeholder="WC34FE74"
          autoCapitalize="characters"
          value={wearCareId}
          onChangeText={setWearCareId}
        />

        <Button
          label="Search"
          onPress={handleSearch}
          loading={loading}
          fullWidth
        />

        {senior && (
          <View style={styles.card}>
            <Title>{senior.full_name}</Title>

            <Body>
              WearCare ID: {senior.wearcare_id}
            </Body>

            <View style={{ height: spacing.lg }} />

            <Button
              label="Send Connection Request"
              onPress={handleSendRequest}
              loading={loading}
              fullWidth
            />
          </View>
        )}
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

  card: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.lg,
  },
});