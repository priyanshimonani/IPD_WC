import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import {
  useAuthStore,
  useConnectionStore,
  useSOSStore,
} from '@/store';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';

const FALL_COUNTDOWN_SECONDS = 30;
const SOS_COUNTDOWN_SECONDS = 5;
const MOCK_HOSPITAL = { name: 'City Care Hospital', distance: '2.1 km' };

function StatusRow({ icon, title, detail, done = false }) {
  return (
    <View style={styles.statusRow} accessibilityLiveRegion="polite">
      <Ionicons
        name={done ? 'checkmark-circle' : icon}
        size={30}
        color={done ? colors.surface : 'rgba(255,255,255,0.75)'}
      />
      <View style={styles.statusCopy}>
        <Text style={styles.statusTitle}>{title}</Text>
        <Text style={styles.statusDetail}>{detail}</Text>
      </View>
      <Text style={styles.statusWord}>{done ? 'Done' : 'In progress'}</Text>
    </View>
  );
}

function ContactRow({ name, detail, onCall, emergency = false }) {
  return (
    <View style={styles.contactRow}>
      <View style={styles.contactCopy}>
        <Text style={styles.contactName}>{name}</Text>
        <Text style={styles.contactDetail}>{detail}</Text>
      </View>
      <Pressable
        onPress={onCall}
        accessibilityRole="button"
        accessibilityLabel={`Call ${name}`}
        style={[styles.contactButton, emergency && styles.emergencyCallButton]}
      >
        <Ionicons name="call" size={20} color={colors.surface} />
        <Text style={styles.contactButtonText}>Call</Text>
      </Pressable>
    </View>
  );
}

function ScreenHeader({ onLanguagePress }) {
  return (
    <View style={styles.screenHeader}>
      <Text style={styles.headerTitle}>WEARCARE · EMERGENCY</Text>
      <Pressable
        onPress={onLanguagePress}
        style={styles.languageButton}
        accessibilityRole="button"
        accessibilityLabel="Choose language"
      >
        <Ionicons name="globe-outline" size={24} color={colors.surface} />
        <Text style={styles.languageButtonText}>Language</Text>
      </Pressable>
    </View>
  );
}

export default function SeniorSOSScreen() {
  const router = useRouter();
  const { mode, request, view } = useLocalSearchParams();
  const profile = useAuthStore((state) => state.profile);
  const connectedCaregivers = useConnectionStore(
    (state) => state.connectedCaregivers
  );
  const loadConnectedCaregivers = useConnectionStore(
    (state) => state.loadConnectedCaregivers
  );
  const status = useSOSStore((state) => state.status);
  const incident = useSOSStore((state) => state.incident);
  const recordSOSActivation = useSOSStore(
    (state) => state.recordSOSActivation
  );
  const startSOSCountdown = useSOSStore(
    (state) => state.startSOSCountdown
  );
  const startFallCountdown = useSOSStore(
    (state) => state.startFallCountdown
  );
  const cancelCountdown = useSOSStore((state) => state.cancelCountdown);
  const recordSeniorResponse = useSOSStore(
    (state) => state.recordSeniorResponse
  );
  const resolveIncident = useSOSStore((state) => state.resolve);

  const caregiver = connectedCaregivers[0];
  const seniorName = profile?.full_name || profile?.name || 'Kamala Sharma';
  const contactName =
    profile?.emergency_contact_name ||
    profile?.emergencyContactName ||
    caregiver?.caregiver_name ||
    caregiver?.name ||
    'Priya';
  const [secondsLeft, setSecondsLeft] = useState(SOS_COUNTDOWN_SECONDS);
  const [helpProgress, setHelpProgress] = useState(0);
  const [okConfirmed, setOkConfirmed] = useState(false);
  const handledManualRequest = useRef(null);

  const fallRoute = mode === 'fall' || mode === 'test';
  const manualRoute = mode === 'manual';
  const isSending = status === 'countdown' && !okConfirmed;
  const isFallCountdown =
    isSending &&
    (incident?.countdownKind
      ? incident.countdownKind === 'fall'
      : incident?.trigger === 'fall' || fallRoute);
  const isActive = ['alerting', 'acknowledged', 'escalating'].includes(status);
  const mockHelpView = view === 'help' && !isActive;
  const showHelpSent = isActive || mockHelpView;
  const countdownDuration = isFallCountdown
    ? FALL_COUNTDOWN_SECONDS
    : SOS_COUNTDOWN_SECONDS;

  useEffect(() => {
    if (connectedCaregivers.length === 0) loadConnectedCaregivers();
  }, [connectedCaregivers.length, loadConnectedCaregivers]);

  useEffect(() => {
    if (!fallRoute && !manualRoute) return;
    if (manualRoute) {
      if (handledManualRequest.current === request) return;
      handledManualRequest.current = request;
      setOkConfirmed(false);
      setHelpProgress(0);
      startSOSCountdown({ seniorName });
      return;
    }
    if (
      incident?.trigger === 'fall' &&
      Boolean(incident?.isSimulated) === (mode === 'test')
    ) {
      return;
    }
    setOkConfirmed(false);
    setHelpProgress(0);
    startFallCountdown({ seniorName, isSimulated: mode === 'test' });
  }, [
    fallRoute,
    incident?.id,
    incident?.isSimulated,
    incident?.trigger,
    manualRoute,
    mode,
    request,
    seniorName,
    startFallCountdown,
    startSOSCountdown,
  ]);

  useEffect(() => {
    if (!isSending) return undefined;

    let remaining = countdownDuration;
    setSecondsLeft(remaining);
    const timer = setInterval(() => {
      remaining = Math.max(remaining - 1, 0);
      setSecondsLeft(remaining);
      if (remaining === 0) {
        clearInterval(timer);
        recordSOSActivation({
          source: isFallCountdown ? 'fall_timeout' : 'manual_countdown_expired',
          seniorName: incident?.seniorName || seniorName,
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [
    countdownDuration,
    incident?.id,
    incident?.seniorName,
    isFallCountdown,
    isSending,
    recordSOSActivation,
    seniorName,
  ]);

  useEffect(() => {
    if (!isActive) return undefined;
    setHelpProgress(0);
    const timer = setInterval(() => setHelpProgress((value) => Math.min(value + 1, 4)), 1400);
    return () => clearInterval(timer);
  }, [incident?.id, isActive]);

  useEffect(() => {
    if (isFallCountdown) {
      Vibration.vibrate([0, 400, 600], true);
      return () => Vibration.cancel();
    }
    Vibration.cancel();
    return undefined;
  }, [isFallCountdown]);

  const handleHelpNow = () => {
    Vibration.cancel();
    recordSOSActivation({
      source: 'manual_help_now',
      seniorName: incident?.seniorName || seniorName,
    });
  };

  const handleSOSPress = () => {
    Vibration.vibrate([0, 100, 80, 100]);
    setOkConfirmed(false);
    setHelpProgress(0);
    startSOSCountdown({ seniorName });
  };

  const handleCancelSending = () => {
    cancelCountdown();
    recordSeniorResponse("I'm OK", 'senior_responded_ok');
    Vibration.cancel();
    setOkConfirmed(true);
  };

  const handleResolve = () => {
    Alert.alert("I'm OK now?", 'Confirm that you are safe before ending this SOS.', [
      { text: 'Keep SOS active', style: 'cancel' },
      {
        text: "I'm OK",
        onPress: () => {
          resolveIncident();
          setOkConfirmed(true);
        },
      },
    ]);
  };

  const callContact = async (label, phone) => {
    if (!phone) {
      Alert.alert(`${label} contact unavailable`, 'A phone number has not been added.');
      return;
    }
    try {
      await Linking.openURL(`tel:${phone}`);
    } catch {
      Alert.alert('Unable to open phone', 'Please use your device phone app.');
    }
  };

  const emergencyPhone =
    profile?.ambulance_phone ||
    profile?.ambulancePhone ||
    profile?.ambulance_contact_phone ||
    profile?.ambulanceContactPhone ||
    '108';
  const familyPhone =
    profile?.emergency_contact_phone ||
    profile?.emergencyContactPhone ||
    caregiver?.caregiver_phone ||
    caregiver?.phone;
  const secondCaregiver = connectedCaregivers[1];
  const neighbourName =
    profile?.neighbour_contact_name ||
    profile?.neighbor_contact_name ||
    'Mrs. Kapoor';
  const neighbourPhone =
    profile?.neighbour_contact_phone ||
    profile?.neighbor_contact_phone ||
    profile?.emergency_neighbour_phone ||
    profile?.emergency_neighbor_phone ||
    profile?.neighbour_phone ||
    profile?.neighbor_phone;
  const hospitalPhone =
    profile?.preferred_hospital_phone ||
    profile?.preferredHospitalPhone ||
    profile?.hospital_phone ||
    profile?.hospitalPhone ||
    profile?.hospital_contact_phone;
  const familyRows = [
    { name: contactName, relation: caregiver?.relationship || 'Daughter', phone: familyPhone },
    ...(secondCaregiver
      ? [{ name: secondCaregiver.caregiver_name || 'Priya', relation: secondCaregiver.relationship || 'Daughter', phone: secondCaregiver.caregiver_phone }]
      : []),
    { name: neighbourName, relation: 'Neighbour · Flat 4B', phone: neighbourPhone },
  ];

  const handleLanguagePress = () => {
    Alert.alert('Choose language', 'Translations are not enabled yet.', [
      { text: 'English' },
      { text: 'हिन्दी' },
      { text: 'मराठी' },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  if (okConfirmed) {
    return (
      <Screen style={styles.countdownScreen}>
        <ScrollView contentContainerStyle={styles.confirmedContent}>
          <Ionicons name="checkmark-circle" size={92} color={colors.surface} />
          <Text style={styles.countdownTitle}>Glad you're OK</Text>
          <Text style={styles.confirmedMessage}>
            Your family has been told you're OK.
          </Text>
          <Button
            label="BACK TO HOME"
            onPress={() => router.replace('/(senior)/home')}
            style={styles.backHomeButton}
            labelStyle={styles.backHomeLabel}
          />
        </ScrollView>
      </Screen>
    );
  }

  if (isSending) {
    return (
      <Screen style={styles.countdownScreen}>
        <ScrollView contentContainerStyle={styles.countdownContent}>
          <ScreenHeader onLanguagePress={handleLanguagePress} />
          <Text style={styles.countdownTitle}>
            {isFallCountdown ? 'Did you fall?' : 'Calling for help'}
          </Text>
          <View
            style={styles.countdownRing}
            accessibilityRole="timer"
            accessibilityLabel={`${secondsLeft} seconds remaining`}
            accessibilityLiveRegion="assertive"
          >
            <View style={styles.countdownRingInner}>
              <Text style={styles.countdownNumber}>{secondsLeft}</Text>
              <Text style={styles.countdownUnit}>seconds</Text>
            </View>
          </View>
          <Text style={styles.countdownMessage}>
            {isFallCountdown
              ? `Calling your family in ${secondsLeft}s`
              : `Pressed by mistake? Tap "I'm OK" to stop.`}
          </Text>
          <View style={styles.countdownActions}>
            <Button
              label="✓  I'M OK"
              onPress={handleCancelSending}
              accessibilityLabel="I'm OK"
              style={styles.okButton}
              labelStyle={styles.okButtonLabel}
            />
            <Button
              label="HELP NOW"
              onPress={handleHelpNow}
              style={styles.helpNowButton}
              labelStyle={styles.helpNowLabel}
            />
          </View>
        </ScrollView>
      </Screen>
    );
  }

  if (showHelpSent) {
    const helpConfirmed = mockHelpView || helpProgress >= 3;
    return (
      <Screen style={styles.helpScreen}>
        <ScrollView contentContainerStyle={styles.helpContent}>
          {/* Red while help is being reached; calm blue once every step is done */}
          <View style={[styles.helpBanner, helpConfirmed && styles.helpBannerCalm]}>
            <Text style={styles.helpTitle}>
              {helpConfirmed ? 'Help is coming' : 'Help is on the way'}
            </Text>
            <StatusRow
              icon="time-outline"
              title="Alerting your family"
              detail={mockHelpView || helpProgress >= 1 ? 'Your family has been alerted' : 'Sending your alert…'}
              done={mockHelpView || helpProgress >= 1}
            />
            <StatusRow
              icon="time-outline"
              title={`Waiting for ${contactName}`}
              detail={mockHelpView || helpProgress >= 3 ? `${contactName} has seen your alert` : 'Waiting for a response'}
              done={mockHelpView || helpProgress >= 3}
            />
            <StatusRow
              icon="time-outline"
              title="Finding your location"
              detail="Sharing your location"
              done={mockHelpView || helpProgress >= 2}
            />
          </View>

          <Button
            label="✓  I'M OK"
            onPress={handleResolve}
            style={styles.okButton}
            labelStyle={styles.okButtonLabel}
          />

          <Text style={styles.sectionHeading}>Emergency</Text>
          <View style={styles.card}>
            <ContactRow
              name="Ambulance"
              detail="108 · 112 also works"
              emergency
              onCall={() => callContact('Ambulance', emergencyPhone)}
            />
            <ContactRow
              name={profile?.preferred_hospital_name || MOCK_HOSPITAL.name}
              detail={`Nearest · ${profile?.preferred_hospital_distance || MOCK_HOSPITAL.distance}`}
              emergency
              onCall={() => callContact('Hospital', hospitalPhone)}
            />
          </View>

          <Text style={styles.sectionHeading}>Call your family</Text>
          <View style={styles.card}>
            {familyRows.map((contact) => (
              <ContactRow
                key={`${contact.name}-${contact.relation}`}
                name={contact.name}
                detail={contact.relation}
                onCall={() => callContact(contact.name, contact.phone)}
              />
            ))}
          </View>

          <View style={styles.quickLinks}>
            <Pressable
              onPress={() => router.push('/(senior)/medical-info')}
              accessibilityRole="button"
              style={styles.quickLink}
            >
              <Ionicons name="medical-outline" size={24} color={colors.textPrimary} />
              <Text style={styles.quickLinkLabel}>My medical info</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/(senior)/first-aid')}
              accessibilityRole="button"
              style={styles.quickLink}
            >
              <Ionicons name="bandage-outline" size={24} color={colors.textPrimary} />
              <Text style={styles.quickLinkLabel}>First aid</Text>
            </Pressable>
          </View>
        </ScrollView>
      </Screen>
    );
  }

  return (
    <Screen style={styles.helpScreen}>
      <ScrollView contentContainerStyle={styles.helpContent}>
        <Text style={styles.homeTitle}>Need help?</Text>
        <Button
          label="SOS — GET HELP"
          leftIcon="alert-circle"
          onPress={handleSOSPress}
          style={styles.helpNowButton}
          labelStyle={styles.helpNowLabel}
        />
        <Button
          label="MY MEDICAL INFO"
          onPress={() => router.push('/(senior)/medical-info')}
          style={styles.normalLink}
          labelStyle={styles.normalLinkText}
        />
        <Button
          label="FIRST AID"
          onPress={() => router.push('/(senior)/first-aid')}
          style={styles.normalLink}
          labelStyle={styles.normalLinkText}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  countdownScreen: { backgroundColor: '#B3261E' },
  countdownContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  screenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    marginBottom: spacing.md,
  },
  homeTitle: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
  },
  headerTitle: {
    flex: 1,
    color: colors.surface,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
  },
  languageButton: {
    minWidth: 48,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.surface,
  },
  languageButtonText: { color: colors.surface, fontSize: 18, fontWeight: '700' },
  countdownTitle: {
    color: colors.surface,
    fontSize: 34,
    lineHeight: 42,
    fontWeight: '900',
    textAlign: 'center',
  },
  countdownRing: {
    width: 212,
    aspectRatio: 1,
    borderRadius: 106,
    borderWidth: 14,
    borderColor: 'rgba(255,255,255,0.3)',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownRingInner: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
    borderWidth: 4,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownNumber: { color: colors.surface, fontSize: 64, lineHeight: 72, fontWeight: '900' },
  countdownUnit: { color: colors.surface, fontSize: 18, fontWeight: '700' },
  countdownMessage: {
    color: colors.surface,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  countdownActions: { gap: spacing.md },
  okButton: {
    minHeight: 84,
    backgroundColor: '#157347',
    borderRadius: radius.lg,
    marginBottom: spacing.md,
  },
  okButtonLabel: { color: colors.surface, fontSize: 28, lineHeight: 36, fontWeight: '900' },
  helpNowButton: {
    minHeight: 64,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
  },
  helpNowLabel: { color: '#8A1C14', fontSize: 22, fontWeight: '900' },
  confirmedContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.lg,
  },
  confirmedMessage: {
    color: colors.surface,
    fontSize: 21,
    lineHeight: 30,
    fontWeight: '700',
    textAlign: 'center',
  },
  backHomeButton: { minHeight: 64, alignSelf: 'stretch', backgroundColor: colors.surface },
  backHomeLabel: { color: '#8A1C14', fontSize: 20, fontWeight: '900' },
  helpScreen: { backgroundColor: '#EEF1F4' },
  helpContent: { padding: spacing.md, paddingBottom: spacing.xl },
  // Calm dark blue, so the green "I'M OK" button below stays the only green action
  helpBannerCalm: { backgroundColor: '#1D4E89' },
  helpBanner: {
    backgroundColor: '#B3261E',
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  helpTitle: {
    color: colors.surface,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '900',
    marginBottom: spacing.xs,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.28)',
  },
  statusCopy: { flex: 1 },
  statusTitle: { color: colors.surface, fontSize: 18, lineHeight: 24, fontWeight: '900' },
  statusDetail: { color: colors.surface, fontSize: 18, lineHeight: 24 },
  statusWord: { color: colors.surface, fontSize: 18, fontWeight: '800' },
  sectionHeading: { color: colors.textPrimary, fontSize: 22, lineHeight: 28, fontWeight: '900', marginTop: spacing.sm, marginBottom: spacing.xs },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 76,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  contactCopy: { flex: 1 },
  contactName: { color: colors.textPrimary, fontSize: 19, lineHeight: 25, fontWeight: '900' },
  contactDetail: { color: colors.textSecondary, fontSize: 18, lineHeight: 24 },
  contactButton: {
    minWidth: 92,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: radius.md,
    backgroundColor: '#157347',
    paddingHorizontal: spacing.sm,
  },
  emergencyCallButton: { backgroundColor: '#D92D20' },
  contactButtonText: { color: colors.surface, fontSize: 18, fontWeight: '900' },
  quickLinks: { flexDirection: 'row', gap: spacing.sm },
  quickLink: {
    flex: 1,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xs,
  },
  quickLinkLabel: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
  normalLink: { minHeight: 64, marginBottom: spacing.md, backgroundColor: colors.surface },
  normalLinkText: { color: colors.textPrimary, fontSize: 20, fontWeight: '900' },
});
