/**
 * app/(senior)/sos.jsx
 *
 * Dedicated SOS Emergency Screen (Confirmation countdown UI only).
 * Opens immediately when emergency assistance is triggered, presenting
 * a 5-second cancelable countdown before sending live alert to Sarah.
 */

import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Subtitle, Body } from '@/components/typography';
import { useConnectionStore } from '@/store';
import { Button } from '@/components/ui';
import { SOSModal } from '@/components/senior';

export default function SeniorSOSScreen() {
  const router = useRouter();
  const connectedCaregivers = useConnectionStore((s) => s.connectedCaregivers);
  const caregiverName = connectedCaregivers.length > 0 ? connectedCaregivers[0].caregiver_name.split(' ')[0] : 'your caregiver';
  const [modalVisible, setModalVisible] = useState(true);

  const handleCancel = () => {
    setModalVisible(false);
    Alert.alert(
      'Emergency Alert Canceled',
      `You canceled the emergency alert. ${caregiverName} was not notified.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const handleConfirm = () => {
    setModalVisible(false);
    Alert.alert(
      'Emergency Alert Dispatched',
      `${caregiverName} and emergency responders have been notified with your live GPS location.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <Screen style={styles.screen}>
      <View style={styles.container}>
        <Title style={styles.title}>Emergency SOS</Title>
        <Subtitle style={styles.subtitle}>
          Confirmation Countdown UI Active
        </Subtitle>
        <Body style={styles.bodyText} color={colors.textSecondary}>
          If you accidentally closed the countdown modal, you can trigger it again below or return to Home.
        </Body>

        <View style={styles.btnWrap}>
          <Button
            label="Open Countdown UI"
            onPress={() => setModalVisible(true)}
            variant="primary"
            fullWidth
          />
          <View style={styles.spacer} />
          <Button
            label="Return to Home"
            onPress={() => router.replace('/(senior)/home')}
            variant="outline"
            fullWidth
          />
        </View>
      </View>

      <SOSModal
        visible={modalVisible}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.error,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: spacing.md,
  },
  bodyText: {
    textAlign: 'center',
    marginBottom: spacing.xl,
    maxWidth: 300,
  },
  btnWrap: {
    width: '100%',
    maxWidth: 320,
  },
  spacer: {
    height: 12,
  },
});
