import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';

import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';
import { colors, spacing, radius } from '@/theme';
import { useConnectionStore } from '@/store';

export default function SeniorConnectionsScreen() {
  const {
    pendingReceived,
    loadReceivedRequests,
    acceptRequest,
    rejectRequest,
    isLoading,
  } = useConnectionStore();

  const {
  connectedCaregivers,
  loadConnectedCaregivers,
} = useConnectionStore();

  useEffect(() => {
    loadReceivedRequests();
    loadReceivedRequests();
  loadConnectedCaregivers();
  }, []);

  const handleAccept = async (id) => {
    const result = await acceptRequest(id);

    if (!result.success) {
      Alert.alert('Unable to Accept', result.error);
    }
  };

  const handleReject = async (id) => {
    const result = await rejectRequest(id);

    if (!result.success) {
      Alert.alert('Unable to Reject', result.error);
    }
  };

  return (
    <Screen style={styles.screen}>
      <FlatList
        contentContainerStyle={styles.container}
        data={pendingReceived.filter(
  (request) => request.status === 'pending'
)}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <Title>Connections</Title>

            <Body style={styles.subtitle}>
              Manage caregivers connected to your WearCare account.
            </Body>

            <Title style={styles.sectionTitle}>
  Connected Caregivers
</Title>

{connectedCaregivers.length === 0 ? (
  <View style={styles.emptyCard}>
    <Body>No caregiver connected yet.</Body>
  </View>
) : (
  connectedCaregivers.map((caregiver) => (
    <View key={caregiver.caregiver_id} style={styles.card}>
      <Title>{caregiver.caregiver_name}</Title>
      <Body>{caregiver.caregiver_email}</Body>
      <Body>{caregiver.caregiver_phone}</Body>
    </View>
  ))
)}

            <Title style={styles.sectionTitle}>
              Pending Requests
            </Title>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Body>
              {isLoading
                ? 'Loading...'
                : 'No pending requests.'}
            </Body>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Title style={styles.name}>
  {item.caregiver_name}
</Title>

            <Body style={styles.status}>
              Status: {item.status}
            </Body>

            <View style={styles.buttonRow}>
              <Button
                label="Accept"
                onPress={() => handleAccept(item.id)}
                fullWidth
              />

              <View style={{ height: 10 }} />

              <Button
                label="Decline"
                variant="ghost"
                onPress={() => handleReject(item.id)}
                fullWidth
              />
            </View>
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },

  container: {
    padding: spacing.lg,
    paddingBottom: 120,
  },

  subtitle: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },

  sectionTitle: {
    marginBottom: spacing.md,
  },

  emptyCard: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    alignItems: 'center',
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },

  name: {
    fontSize: 18,
    marginBottom: 6,
  },

  status: {
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },

  buttonRow: {
    marginTop: spacing.sm,
  },
});