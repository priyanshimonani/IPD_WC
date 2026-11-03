import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import {
  useConnectionStore,
  useDeviceStore,
  useLocationStore,
  useSOSStore,
} from '@/store';
import { colors, radius, spacing } from '@/theme';

const valueFrom = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== '');

const toDate = (value) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const displayDate = (value) => toDate(value)?.toLocaleString() || 'Unavailable';

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function healthValue(value, recordedAt, incidentAt) {
  if (value === undefined || value === null || value === '') {
    return 'Unavailable — no reading recorded';
  }
  const recorded = toDate(recordedAt);
  const incident = toDate(incidentAt);
  if (!recorded || !incident) {
    return `${value} — timestamp unavailable; not verified at incident time`;
  }
  if (Math.abs(recorded.getTime() - incident.getTime()) > 120_000) {
    return `${value} — outdated (${recorded.toLocaleTimeString()})`;
  }
  return `${value} — recorded near incident (${recorded.toLocaleTimeString()})`;
}

export default function CaregiverSOSIncidentScreen() {
  const { mode } = useLocalSearchParams();
  const connectedSeniors = useConnectionStore((state) => state.connectedSeniors);
  const loadConnectedSeniors = useConnectionStore((state) => state.loadConnectedSeniors);
  const connectionError = useConnectionStore((state) => state.error);
  const deviceStatus = useDeviceStore((state) => state.connectionStatus);
  const lastSyncAt = useDeviceStore((state) => state.lastSyncAt);
  const sensorData = useDeviceStore((state) => state.sensorData);
  const currentPosition = useLocationStore((state) => state.currentPosition);
  const lastKnownPosition = useLocationStore((state) => state.lastKnownPosition);
  const status = useSOSStore((state) => state.status);
  const incident = useSOSStore((state) => state.incident);
  const events = useSOSStore((state) => state.events);
  const acknowledge = useSOSStore((state) => state.acknowledge);
  const resolve = useSOSStore((state) => state.resolve);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (connectedSeniors.length === 0) loadConnectedSeniors();
  }, [connectedSeniors.length, loadConnectedSeniors]);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const senior =
    connectedSeniors.find(
      (item) => item.senior_name === incident?.seniorName
    ) || connectedSeniors[0];
  const seniorName =
    incident?.seniorName ||
    senior?.senior_name ||
    senior?.fullName ||
    'Senior';
  const isTest = Boolean(incident?.isSimulated || mode === 'test');
  const incidentDate = toDate(incident?.startedAt);
  const elapsedMinutes = incidentDate
    ? Math.max(Math.floor((now - incidentDate.getTime()) / 60_000), 0)
    : null;
  const elapsed =
    elapsedMinutes === null
      ? 'Time unavailable'
      : elapsedMinutes < 1
        ? 'Less than a minute ago'
        : `${elapsedMinutes} minute${elapsedMinutes === 1 ? '' : 's'} ago`;
  const position = currentPosition || lastKnownPosition;
  const hasCoordinates =
    Number.isFinite(position?.latitude) &&
    Number.isFinite(position?.longitude);
  const coordinateText = hasCoordinates
    ? `${position.latitude}, ${position.longitude}`
    : 'Unavailable — no verified coordinates';
  const locationTimestamp = valueFrom(
    position?.timestamp,
    position?.recordedAt,
    position?.recorded_at
  );
  const address = valueFrom(senior?.address, senior?.senior_address);
  const country = String(
    senior?.country_code || senior?.country || senior?.country_name || ''
  ).trim().toLowerCase();
  const indiaNumber = ['in', 'ind', 'india'].includes(country) ? '112' : null;
  const verifiedEmergencyNumber =
    (senior?.emergency_number_verified || senior?.emergencyNumberVerified) &&
    valueFrom(senior?.emergency_number, senior?.emergencyNumber);
  const emergencyNumber = verifiedEmergencyNumber || indiaNumber;
  const recordedAt =
    valueFrom(
      sensorData?.recordedAt,
      sensorData?.recorded_at,
      sensorData?.timestamp,
      sensorData?.updatedAt
    ) || lastSyncAt;
  const heartRate = valueFrom(sensorData?.heartRate, sensorData?.heart_rate);
  const spo2 = valueFrom(
    sensorData?.spo2,
    sensorData?.SpO2,
    sensorData?.oxygenSaturation
  );
  const incidentTime = displayDate(incident?.startedAt);
  const eventTime = (type) => {
    const event = events.find((item) => item.type === type);
    return event ? displayDate(event.timestamp) : 'Not recorded';
  };

  const openDialer = (name, phone, message) => {
    if (isTest) {
      Alert.alert('Test simulation', 'No real calls are placed for simulated incidents.');
      return;
    }
    if (!phone) {
      Alert.alert(`${name} unavailable`, 'A verified phone number is not available.');
      return;
    }

    Alert.alert(
      `Call ${name}?`,
      message || 'Your phone app will open. Confirm the call there.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Open dialer',
          onPress: async () => {
            try {
              await Linking.openURL(`tel:${phone}`);
            } catch {
              Alert.alert('Unable to open phone', 'Please use your device phone app.');
            }
          },
        },
      ]
    );
  };

  const handleEmergencyCall = () => {
    if (!emergencyNumber) {
      Alert.alert(
        'Emergency number unavailable',
        'The senior’s country or verified emergency number is not available. Use the local emergency number directly.'
      );
      return;
    }
    openDialer(
      `Emergency Services (${emergencyNumber})`,
      emergencyNumber,
      `This opens the senior’s local emergency number (${emergencyNumber}) in your phone app. Confirm only if emergency help is needed.`
    );
  };

  const handleResolve = () => {
    Alert.alert(
      'Resolve this incident?',
      'Confirm that the incident is over and the senior is safe.',
      [
        { text: 'Keep incident open', style: 'cancel' },
        { text: 'Mark as resolved', onPress: () => resolve(), style: 'destructive' },
      ]
    );
  };

  const activeTimeline = [
    {
      label: 'SOS activated',
      value: eventTime('sos_activated'),
    },
    {
      label: 'Guardian notified',
      value: isTest
        ? 'Not sent — simulated event'
        : 'Not sent — push notifications are not configured',
    },
    {
      label: 'Guardian acknowledged',
      value: eventTime('guardian_acknowledged'),
    },
    {
      label: 'Incident resolved',
      value: eventTime('incident_resolved'),
    },
  ];

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner} accessibilityRole="alert">
          <Text style={styles.bannerTitle}>SOS ALERT</Text>
          <Text style={styles.bannerText}>{seniorName} needs help.</Text>
          <Text style={styles.bannerTime}>
            {elapsed} • {incidentTime}
          </Text>
          {isTest && (
            <Text style={styles.testLabel}>SIMULATED TEST — NO LIVE ALERT</Text>
          )}
        </View>

        {!incident && (
          <View style={styles.warningCard}>
            <Text style={styles.warningText}>
              No active incident is available on this device. Remote SOS
              notifications are not configured.
              {connectionError ? ` Senior list error: ${connectionError}` : ''}
            </Text>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>INCIDENT STATUS</Text>
          <InfoRow label="Incident time" value={incidentTime} />
          <InfoRow
            label="Senior response"
            value={incident?.response || 'No response recorded'}
          />
          <InfoRow
            label="Current status"
            value={
              status === 'acknowledged'
                ? 'Acknowledged on this device'
                : status === 'resolved'
                  ? 'Resolved on this device'
                  : status === 'alerting'
                    ? 'SOS active on this device'
                    : status
            }
          />
          {incident?.repeatCount > 0 && (
            <InfoRow
              label="Repeated SOS presses"
              value={`${incident.repeatCount} additional press${incident.repeatCount === 1 ? '' : 'es'} recorded`}
            />
          )}
          {status === 'alerting' && (
            <Button
              label="ACKNOWLEDGE ALERT"
              onPress={acknowledge}
              style={styles.ackButton}
              labelStyle={styles.buttonLabel}
              accessibilityHint="Records acknowledgement on this device only."
            />
          )}
          {status === 'acknowledged' && (
            <Text style={styles.localNotice}>
              Acknowledged on this device. No remote update was sent.
            </Text>
          )}
          {status === 'resolved' && (
            <Text style={styles.resolvedNotice}>
              This incident was marked resolved on this device.
            </Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>LOCATION</Text>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapTitle}>MAP UNAVAILABLE</Text>
            <Text style={styles.mapText}>
              A live map cannot be shown because GPS and map integrations are
              not connected.
            </Text>
          </View>
          <InfoRow
            label="Senior location"
            value={
              address
                ? `${address} — profile address, not confirmed current`
                : coordinateText
            }
          />
          <InfoRow label="Last known coordinates" value={coordinateText} />
          <InfoRow
            label="Last location update"
            value={displayDate(locationTimestamp)}
          />
          <InfoRow
            label="Band connection"
            value={
              lastSyncAt
                ? `${deviceStatus}: last sync ${displayDate(lastSyncAt)}`
                : `${deviceStatus} — last connection time unavailable`
            }
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>HEALTH READINGS</Text>
          <InfoRow
            label="Heart rate"
            value={healthValue(heartRate, recordedAt, incident?.startedAt)}
          />
          <InfoRow
            label="SpO2"
            value={healthValue(spo2, recordedAt, incident?.startedAt)}
          />
        </View>

        <View style={styles.actionsCard}>
          <Text style={styles.sectionTitle}>EMERGENCY ACTIONS</Text>
          <Button
            label="CALL SENIOR"
            onPress={() =>
              openDialer(
                'Senior',
                senior?.senior_phone || senior?.phone
              )
            }
            style={styles.callButton}
            labelStyle={styles.buttonLabel}
          />
          <Button
            label={`CALL EMERGENCY SERVICES${emergencyNumber ? ` (${emergencyNumber})` : ''}`}
            onPress={handleEmergencyCall}
            style={styles.emergencyButton}
            labelStyle={styles.buttonLabel}
            accessibilityHint="Asks for confirmation before opening the phone dialer."
          />
          {status !== 'resolved' && (
            <Button
              label="MARK AS RESOLVED"
              onPress={handleResolve}
              style={styles.resolveButton}
              labelStyle={styles.buttonLabel}
            />
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>INCIDENT TIMELINE</Text>
          {activeTimeline.map((item) => (
            <InfoRow key={item.label} label={item.label} value={item.value} />
          ))}
          {events
            .filter((event) => event.type === 'senior_responded_ok')
            .map((event) => (
              <InfoRow
                key={event.id}
                label="Senior responded: I'm OK"
                value={displayDate(event.timestamp)}
              />
            ))}
        </View>

        <Text style={styles.footerNote}>
          Acknowledgement and resolution are local only. No emergency
          notification has been sent by this build.
        </Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xl },
  banner: {
    backgroundColor: '#B4232F',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  bannerTitle: {
    color: colors.surface,
    fontSize: 34,
    fontWeight: '900',
    textAlign: 'center',
  },
  bannerText: {
    color: colors.surface,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  bannerTime: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  testLabel: {
    color: '#FFF3CD',
    fontSize: 15,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  warningCard: {
    backgroundColor: colors.warningLight,
    borderColor: colors.warning,
    borderWidth: 2,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  warningText: {
    color: colors.textPrimary,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '700',
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.divider,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 21,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  infoRow: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoLabel: {
    color: colors.textSecondary,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 3,
  },
  infoValue: { color: colors.textPrimary, fontSize: 16, lineHeight: 22 },
  ackButton: {
    minHeight: 64,
    backgroundColor: colors.primaryBlue,
    marginTop: spacing.md,
  },
  localNotice: {
    color: colors.warning,
    fontSize: 15,
    fontWeight: '800',
    marginTop: spacing.md,
  },
  resolvedNotice: {
    color: colors.success,
    fontSize: 15,
    fontWeight: '800',
    marginTop: spacing.md,
  },
  mapPlaceholder: {
    minHeight: 140,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  mapTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: spacing.xs,
  },
  mapText: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
  actionsCard: {
    backgroundColor: colors.surface,
    borderColor: colors.divider,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  callButton: {
    minHeight: 66,
    backgroundColor: colors.primaryBlue,
    marginTop: spacing.sm,
  },
  emergencyButton: {
    minHeight: 70,
    backgroundColor: colors.error,
    marginTop: spacing.sm,
  },
  resolveButton: {
    minHeight: 66,
    backgroundColor: colors.success,
    marginTop: spacing.sm,
  },
  buttonLabel: { color: colors.surface, fontSize: 18, fontWeight: '900' },
  footerNote: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
