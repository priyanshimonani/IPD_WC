import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import {
  useConnectionStore,
  useDeviceStore,
  useLocationStore,
  useSOSStore,
} from '@/store';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import RealMap from '@/components/ui/RealMap';
import { DEMO_HOME } from '@/utils/demoLocation';

const valueFrom = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== '');
const toDate = (value) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};
const displayTime = (value) => toDate(value)?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) || value;

function Metric({ icon, label, value }) {
  return (
    <View style={styles.metric}>
      <View style={styles.metricLabelRow}>
        <Ionicons name={icon} size={22} color={colors.textSecondary} />
        <Text style={styles.metricLabel}>{label}</Text>
      </View>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function IncidentAction({ icon, label, onPress, emergency = false }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[styles.actionButton, emergency && styles.emergencyAction]}
    >
      <Ionicons name={icon} size={22} color={colors.surface} />
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

export default function CaregiverSOSIncidentScreen() {
  const router = useRouter();
  const { mode } = useLocalSearchParams();
  const connectedSeniors = useConnectionStore((state) => state.connectedSeniors);
  const loadConnectedSeniors = useConnectionStore((state) => state.loadConnectedSeniors);
  const lastSyncAt = useDeviceStore((state) => state.lastSyncAt);
  const sensorData = useDeviceStore((state) => state.sensorData);
  const currentPosition = useLocationStore((state) => state.currentPosition);
  const lastKnownPosition = useLocationStore((state) => state.lastKnownPosition);
  const incident = useSOSStore((state) => state.incident);
  const events = useSOSStore((state) => state.events);
  const resolve = useSOSStore((state) => state.resolve);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (connectedSeniors.length === 0) loadConnectedSeniors();
  }, [connectedSeniors.length, loadConnectedSeniors]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const senior =
    connectedSeniors.find((item) => item.senior_name === incident?.seniorName) ||
    connectedSeniors[0];
  const seniorName =
    incident?.seniorName || senior?.senior_name || senior?.fullName || 'Kamala';
  const isTest = Boolean(incident?.isSimulated || mode === 'test');
  const incidentDate = toDate(incident?.startedAt);
  const elapsedMinutes = incidentDate
    ? Math.max(Math.floor((now - incidentDate.getTime()) / 60_000), 0)
    : 2;
  const elapsedText = `${elapsedMinutes} min ago`;
  const position = currentPosition || lastKnownPosition;
  const address = valueFrom(senior?.address, senior?.senior_address) ||
    'Lotus Heights, Andheri West';
  const neighbourName = valueFrom(senior?.neighbour_name, senior?.neighbor_name) || 'Mrs. Kapoor';
  const neighbourPhone = valueFrom(senior?.neighbour_phone, senior?.neighbor_phone) || null;
  const familyPhone = valueFrom(senior?.senior_phone, senior?.phone) || null;
  const hospitalPhone = valueFrom(senior?.hospital_phone, senior?.preferred_hospital_phone) || null;
  const emergencyPhone = valueFrom(senior?.emergency_number, senior?.emergencyNumber) || '108';
  const heartRate = valueFrom(sensorData?.heartRate, sensorData?.heart_rate) || '96';
  const oxygenValue = String(valueFrom(sensorData?.spo2, sensorData?.SpO2, sensorData?.oxygenSaturation) || '94%');
  const oxygen = oxygenValue.includes('%') ? oxygenValue : `${oxygenValue}%`;
  const syncLabel = lastSyncAt ? displayTime(lastSyncAt) : 'Just now';
  const ambulanceTime = incidentDate
    ? displayTime(new Date(incidentDate.getTime() + 2 * 60_000))
    : '14:32';

  const openDialer = (name, phone) => {
    if (isTest) {
      Alert.alert('Test call', `This previews calling ${name}. No call is placed.`);
      return;
    }
    if (!phone) {
      Alert.alert(`${name} phone number`, 'Add a phone number to this profile to call from here.');
      return;
    }
    Alert.alert(`Call ${name}?`, 'Your phone app will open. Confirm the call there.', [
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
    ]);
  };

  const handleResolve = () => {
    Alert.alert('Mark as resolved?', `Confirm that ${seniorName} is safe.`, [
      { text: 'Keep open', style: 'cancel' },
      { text: 'Mark as resolved', onPress: resolve },
    ]);
  };

  const eventTime = (type, fallback) => {
    const event = events.find((item) => item.type === type);
    return event ? displayTime(event.timestamp) : fallback;
  };

  const timeline = [
    { icon: 'alert-circle', label: 'Fall detected', time: eventTime('fall_detected', '14:30') },
    { icon: 'time', label: 'No response after 30s', time: eventTime('sos_activated', '14:31') },
    { icon: 'call', label: 'Ambulance called', time: eventTime('ambulance_called', ambulanceTime) },
    { icon: 'home', label: 'Neighbour notified', time: eventTime('neighbour_notified', '14:32') },
    { icon: 'checkmark-circle', label: 'Neighbour accepted', time: eventTime('neighbour_accepted', '14:33') },
  ];

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner} accessibilityRole="alert">
          <Pressable
            onPress={() => router.replace('/(caretaker)/dashboard')}
            accessibilityRole="button"
            accessibilityLabel="Back to caretaker dashboard"
            hitSlop={8}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={26} color={colors.surface} />
          </Pressable>
          <View style={styles.bannerHeading}>
            <Ionicons name="warning" size={28} color={colors.surface} />
            <Text style={styles.bannerTitle}>FALL DETECTED</Text>
          </View>
          <Text style={styles.bannerText}>{seniorName} · {elapsedText}</Text>
        </View>

        <View style={styles.ambulanceCard}>
          <View style={styles.ambulanceIcon}>
            <Ionicons name="medical" size={26} color="#B3261E" />
          </View>
          <View style={styles.ambulanceCopy}>
            <Text style={styles.ambulanceTitle}>Ambulance called at {ambulanceTime}</Text>
            <Text style={styles.ambulanceDetail}>ETA 8 min · {seniorName}: No response</Text>
          </View>
          <Text style={styles.ambulanceStatus}>On the way</Text>
        </View>

        <View style={styles.metrics}>
          <Metric icon="heart" label="Heart rate" value={`${heartRate} bpm`} />
          <Metric icon="water" label="SpO₂" value={String(oxygen)} />
          <Metric icon="walk" label="Motion" value="Still" />
        </View>

        <View style={styles.map} accessibilityLabel={`Map showing ${seniorName}'s location near ${address}`}>
          <RealMap
            interactive
            accessibilityLabel={`Map showing ${seniorName}'s location near ${address}`}
            markers={[{ ...DEMO_HOME, color: '#D92D20', label: 'SOS', icon: 'pin', pulse: true }]}
            zoom={17}
          />
          <View style={styles.mapTag}><Text style={styles.mapTagText}>Senior location</Text></View>
        </View>
        <View style={styles.locationCaption}>
          <Ionicons name="location" size={22} color="#157347" />
          <Text style={styles.locationText}>{address} · {neighbourName} accepted, 1 min away</Text>
        </View>

        <View style={styles.actionGrid}>
          <IncidentAction icon="call" label={`Call ${seniorName}`} onPress={() => openDialer(seniorName, familyPhone)} />
          <IncidentAction
            icon="headset"
            label="Listen in"
            onPress={() => Alert.alert('Listen in', `Stay close to your phone while ${seniorName} answers.`)}
          />
          <IncidentAction icon="medical" label="Call ambulance" emergency onPress={() => openDialer('Ambulance', emergencyPhone)} />
          <IncidentAction icon="home" label="Call neighbour" onPress={() => openDialer(neighbourName, neighbourPhone)} />
          <IncidentAction icon="medkit" label="Call hospital" emergency onPress={() => openDialer('Hospital', hospitalPhone)} />
          <IncidentAction
            icon="navigate"
            label="Get directions"
            onPress={() =>
              Linking.openURL(
                `https://www.google.com/maps/dir/?api=1&destination=${DEMO_HOME.latitude},${DEMO_HOME.longitude}`
              )
            }
          />
        </View>

        <Text style={styles.sectionTitle}>Timeline</Text>
        <View style={styles.timeline}>
          {timeline.map((item, index) => (
            <View key={`${item.label}-${index}`} style={styles.timelineRow}>
              <View style={styles.timelineIcon}>
                <Ionicons name={item.icon} size={20} color={index === timeline.length - 1 ? '#157347' : colors.textPrimary} />
              </View>
              <Text style={styles.timelineLabel}>{item.label}</Text>
              <Text style={styles.timelineTime}>{item.time}</Text>
            </View>
          ))}
        </View>

        {incident?.resolvedAt ? (
          <View style={styles.resolvedCard}>
            <Ionicons name="checkmark-circle" size={24} color="#157347" />
            <Text style={styles.resolvedText}>Incident marked as resolved</Text>
          </View>
        ) : (
          <Button
            label="Mark as resolved"
            leftIcon="checkmark-circle"
            onPress={handleResolve}
            style={styles.resolveButton}
            labelStyle={styles.resolveButtonLabel}
          />
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#EEF1F4' },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  banner: {
    backgroundColor: '#B3261E',
    marginHorizontal: -spacing.md,
    marginTop: -spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
  },
  backButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xs },
  bannerHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  bannerTitle: { color: colors.surface, fontSize: 22, lineHeight: 29, fontWeight: '900' },
  bannerText: { color: colors.surface, fontSize: 20, lineHeight: 27, fontWeight: '800', marginTop: spacing.xs },
  ambulanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  ambulanceIcon: { width: 48, height: 48, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF3F2' },
  ambulanceCopy: { flex: 1 },
  ambulanceTitle: { color: colors.textPrimary, fontSize: 18, lineHeight: 24, fontWeight: '900' },
  ambulanceDetail: { color: colors.textSecondary, fontSize: 18, lineHeight: 24 },
  ambulanceStatus: { color: '#157347', fontSize: 18, lineHeight: 24, fontWeight: '900', maxWidth: 92, textAlign: 'right' },
  metrics: { flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.sm },
  metric: { flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider, borderRadius: radius.md, padding: spacing.sm },
  metricLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metricLabel: { color: colors.textSecondary, fontSize: 18, lineHeight: 23, fontWeight: '700', flexShrink: 1 },
  metricValue: { color: colors.textPrimary, fontSize: 24, lineHeight: 31, fontWeight: '900', marginTop: spacing.xs },
  map: { height: 220, backgroundColor: '#DDE8E0', borderRadius: radius.md, overflow: 'hidden', position: 'relative', marginBottom: spacing.xs },
  mapRoad: { position: 'absolute', height: 9, backgroundColor: '#FFFFFF', borderRadius: radius.full },
  roadOne: { width: '125%', top: '36%', left: '-8%', transform: [{ rotate: '-9deg' }] },
  roadTwo: { width: '125%', top: '68%', left: '-5%', transform: [{ rotate: '13deg' }] },
  roadThree: { width: 200, top: 55, left: '42%', transform: [{ rotate: '72deg' }] },
  mapPinHalo: { position: 'absolute', width: 52, height: 52, borderRadius: radius.full, backgroundColor: 'rgba(217,45,32,0.2)', top: '34%', left: '57%' },
  mapPin: { position: 'absolute', width: 42, height: 42, borderRadius: radius.full, backgroundColor: '#D92D20', alignItems: 'center', justifyContent: 'center', top: '38%', left: '58%' },
  mapTag: { position: 'absolute', left: spacing.sm, bottom: spacing.sm, backgroundColor: colors.surface, borderRadius: radius.sm, paddingHorizontal: spacing.sm, paddingVertical: 4 },
  mapTagText: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
  locationCaption: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: spacing.md },
  locationText: { flex: 1, color: colors.textSecondary, fontSize: 18, lineHeight: 24 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  actionButton: { flexGrow: 1, flexBasis: '47%', minHeight: 58, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, borderRadius: radius.md, backgroundColor: '#18222E', paddingHorizontal: spacing.xs },
  emergencyAction: { backgroundColor: '#D92D20' },
  actionLabel: { color: colors.surface, fontSize: 18, lineHeight: 23, fontWeight: '900', flexShrink: 1, textAlign: 'center' },
  sectionTitle: { color: colors.textPrimary, fontSize: 22, lineHeight: 29, fontWeight: '900', marginBottom: spacing.xs },
  timeline: { backgroundColor: colors.surface, borderRadius: radius.md, paddingHorizontal: spacing.sm, marginBottom: spacing.md },
  timelineRow: { flexDirection: 'row', alignItems: 'center', minHeight: 52, gap: spacing.xs, borderBottomWidth: 1, borderBottomColor: colors.divider },
  timelineIcon: { width: 30, alignItems: 'center' },
  timelineLabel: { flex: 1, color: colors.textPrimary, fontSize: 18, lineHeight: 24, fontWeight: '700' },
  timelineTime: { color: colors.textSecondary, fontSize: 18, lineHeight: 24, fontWeight: '700' },
  resolveButton: { minHeight: 64, backgroundColor: '#157347' },
  resolveButtonLabel: { color: colors.surface, fontSize: 20, fontWeight: '900' },
  resolvedCard: { minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.surface, borderRadius: radius.md },
  resolvedText: { color: '#157347', fontSize: 19, lineHeight: 26, fontWeight: '900' },
});
