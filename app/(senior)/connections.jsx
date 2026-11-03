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
    connectedCaregivers,
    loadReceivedRequests,
    loadConnectedCaregivers,
    acceptRequest,
    rejectRequest,
    isLoading,
  } = useConnectionStore();

  useEffect(() => {
    loadReceivedRequests();
    loadConnectedCaregivers();
  }, []);

  const refreshConnections = async () => {
    await Promise.all([
      loadReceivedRequests(),
      loadConnectedCaregivers(),
    ]);
  };

  const handleAccept = async (connectionId) => {
    if (!connectionId) {
      Alert.alert(
        'Unable to Accept',
        'Connection ID is missing.'
      );
      return;
    }

    const result = await acceptRequest(connectionId);

    if (!result.success) {
      Alert.alert('Unable to Accept', result.error);
      return;
    }

    await refreshConnections();
  };

  const handleReject = async (connectionId) => {
    if (!connectionId) {
      Alert.alert(
        'Unable to Decline',
        'Connection ID is missing.'
      );
      return;
    }

    const result = await rejectRequest(connectionId);

    if (!result.success) {
      Alert.alert('Unable to Decline', result.error);
      return;
    }

    await refreshConnections();
  };

  const pendingRequests = pendingReceived.filter(
    (request) => request.status === 'pending'
  );

  return (
    <Screen style={styles.screen}>
      <FlatList
        contentContainerStyle={styles.container}
        data={pendingRequests}
        keyExtractor={(item) => item.connection_id}
        ListHeaderComponent={
          <View>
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
                <View
                  key={caregiver.caregiver_id}
                  style={styles.card}
                >
                  <Title style={styles.name}>
                    {caregiver.caregiver_name}
                  </Title>

                  {caregiver.caregiver_email ? (
                    <Body>
                      {caregiver.caregiver_email}
                    </Body>
                  ) : null}

                  {caregiver.caregiver_phone ? (
                    <Body>
                      {caregiver.caregiver_phone}
                    </Body>
                  ) : null}

                  {caregiver.caregiver_wearcare_id ? (
                    <Body>
                      WearCare ID:{' '}
                      {caregiver.caregiver_wearcare_id}
                    </Body>
                  ) : null}

                  <Body style={styles.connectedStatus}>
                    ✓ Connected
                  </Body>
                </View>
              ))
            )}

            <Title style={styles.sectionTitle}>
              Pending Requests
            </Title>
          </View>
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

            {item.caregiver_email ? (
              <Body>
                {item.caregiver_email}
              </Body>
            ) : null}

            {item.caregiver_phone ? (
              <Body>
                {item.caregiver_phone}
              </Body>
            ) : null}

            <Body style={styles.status}>
              Status: {item.status}
            </Body>

            <View style={styles.buttonRow}>
              <Button
                label="Accept"
                onPress={() =>
                  handleAccept(item.connection_id)
                }
                loading={isLoading}
                fullWidth
              />

              <View style={styles.buttonSpacer} />

              <Button
                label="Decline"
                variant="ghost"
                onPress={() =>
                  handleReject(item.connection_id)
                }
                loading={isLoading}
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
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },

  emptyCard: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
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
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },

  connectedStatus: {
    marginTop: spacing.sm,
    fontWeight: '700',
  },

  buttonRow: {
    marginTop: spacing.sm,
  },

  buttonSpacer: {
    height: 10,
  },
});