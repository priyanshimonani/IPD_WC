import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Alert,
} from 'react-native';

import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';
import { colors, spacing, radius } from '@/theme';
import { useAuthStore, useConnectionStore } from '@/store';

export default function SeniorConnectionsScreen() {
  const profile = useAuthStore((st) => st.profile);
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
  const myId = profile?.wearcare_id || 'WC34FE74'; // demo fallback until the DB assigns IDs

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Title>My Caregivers</Title>
        <Body style={styles.subtitle}>
          Your caregiver gets your SOS alerts and can see where you are.
        </Body>

        {/* 1. Someone asked to look after you: the one thing to act on */}
        {pendingRequests.map((item) => (
          <View key={item.connection_id} style={[styles.card, styles.requestCard]}>
            <Body style={styles.requestLead}>New request</Body>
            <Title style={styles.name}>{item.caregiver_name}</Title>
            <Body style={styles.requestText}>
              wants to be your caregiver.
            </Body>
            {item.caregiver_phone ? <Body>{item.caregiver_phone}</Body> : null}
            <View style={styles.buttonRow}>
              <Button
                label="Yes, accept"
                onPress={() => handleAccept(item.connection_id)}
                loading={isLoading}
                fullWidth
              />
              <View style={styles.buttonSpacer} />
              <Button
                label="No"
                variant="ghost"
                onPress={() => handleReject(item.connection_id)}
                loading={isLoading}
                fullWidth
              />
            </View>
          </View>
        ))}

        {/* 2. People already looking after you */}
        {connectedCaregivers.map((caregiver) => (
          <View key={caregiver.caregiver_id} style={styles.card}>
            <Title style={styles.name}>{caregiver.caregiver_name}</Title>
            {caregiver.caregiver_phone ? <Body>{caregiver.caregiver_phone}</Body> : null}
            <Body style={styles.connectedStatus}>✓ Looking after you</Body>
          </View>
        ))}

        {/* 3. How to add someone: the caregiver types this code in their app */}
        <Title style={styles.sectionTitle}>Add a caregiver</Title>
        <View style={styles.card}>
          <Body style={styles.idLabel}>Your WearCare ID</Body>
          <Text style={styles.idValue} selectable accessibilityLabel={`Your WearCare ID is ${myId.split('').join(' ')}`}>
            {myId || '—'}
          </Text>
          <Body style={styles.step}>1. Tell this code to your family member.</Body>
          <Body style={styles.step}>2. They type it in their WearCare app.</Body>
          <Body style={styles.step}>3. Their request shows here. Tap "Yes, accept".</Body>
        </View>
        {isLoading && pendingRequests.length === 0 && connectedCaregivers.length === 0 ? (
          <Body style={styles.subtitle}>Loading…</Body>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  requestCard: { borderWidth: 2, borderColor: colors.primaryBlue },
  requestLead: { color: colors.primaryBlue, fontWeight: '800', marginBottom: 4 },
  requestText: { fontSize: 18, marginBottom: spacing.sm },
  idLabel: { color: colors.textSecondary },
  idValue: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 4,
    color: colors.textPrimary,
    marginVertical: spacing.sm,
  },
  step: { fontSize: 17, marginTop: 6 },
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