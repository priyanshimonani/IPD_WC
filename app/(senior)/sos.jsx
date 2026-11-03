import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Vibration,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import {
  useAuthStore,
  useConnectionStore,
  useSOSStore,
} from '@/store';
import { colors, radius, spacing } from '@/theme';

const FALL_COUNTDOWN_SECONDS = 30;
const SOS_COUNTDOWN_SECONDS = 5;

function ChecklistRow({ icon, text, detail, tone = 'normal' }) {
  return (
    <View style={styles.checklistRow} accessibilityLiveRegion="polite">
      <Ionicons
        name={icon}
        size={28}
        color={tone === 'warning' ? '#7A5200' : colors.textPrimary}
      />
      <View style={styles.checklistCopy}>
        <Text style={styles.checklistText}>{text}</Text>
        {detail ? <Text style={styles.checklistDetail}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function ScreenHeader({ onLanguagePress }) {
  return (
    <View style={styles.screenHeader}>
      <Text style={styles.homeTitle}>WEARCARE • EMERGENCY</Text>
      <Pressable
        onPress={onLanguagePress}
        style={styles.languageButton}
        accessibilityRole="button"
        accessibilityLabel="Choose language"
      >
        <Ionicons name="globe-outline" size={28} color={colors.surface} />
      </Pressable>
    </View>
  );
}

export default function SeniorSOSScreen() {
  const router = useRouter();
  const { mode, request } = useLocalSearchParams();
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
  const seniorName = profile?.full_name || profile?.name || 'Senior';
  const contactName =
    profile?.emergency_contact_name ||
    profile?.emergencyContactName ||
    caregiver?.caregiver_name ||
    caregiver?.name ||
    'family';
  const [secondsLeft, setSecondsLeft] = useState(SOS_COUNTDOWN_SECONDS);
  const handledManualRequest = useRef(null);

  const fallRoute = mode === 'fall' || mode === 'test';
  const manualRoute = mode === 'manual';
  const isSending = status === 'countdown';
  const isFallCountdown =
    isSending &&
    (incident?.countdownKind
      ? incident.countdownKind === 'fall'
      : incident?.trigger === 'fall');
  const isActive = ['alerting', 'acknowledged', 'escalating'].includes(status);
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
      startSOSCountdown({ seniorName });
      return;
    }
    if (
      incident?.trigger === 'fall' &&
      Boolean(incident?.isSimulated) === (mode === 'test')
    ) {
      return;
    }

    startFallCountdown({
      seniorName,
      isSimulated: mode === 'test',
    });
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
    if (isFallCountdown) {
      Vibration.vibrate([0, 400, 600], true);
      return () => Vibration.cancel();
    }
    Vibration.cancel();
    return undefined;
  }, [isFallCountdown]);

  const handleSOSPress = () => {
    Vibration.vibrate([0, 100, 80, 100]);
    startSOSCountdown({ seniorName });
  };

  const handleCancelSending = () => {
    cancelCountdown();
    recordSeniorResponse("I'm OK", 'senior_responded_ok');
  };

  const handleResolve = () => {
    Alert.alert(
      "I'm OK now?",
      'Confirm that you are safe before ending this SOS.',
      [
        { text: 'Keep SOS active', style: 'cancel' },
        {
          text: "I'm OK",
          onPress: () => {
            resolveIncident();
            router.replace('/(senior)/home');
          },
        },
      ]
    );
  };

  const handleCallFamily = () => {
    const phone =
      profile?.emergency_contact_phone ||
      profile?.emergencyContactPhone ||
      caregiver?.caregiver_phone ||
      caregiver?.phone;
    openDialer(contactName, phone);
  };

  const hospitalPhone =
    profile?.preferred_hospital_phone ||
    profile?.preferredHospitalPhone ||
    profile?.hospital_phone ||
    profile?.hospitalPhone ||
    profile?.hospital_contact_phone;
  const ambulancePhone =
    profile?.ambulance_phone ||
    profile?.ambulancePhone ||
    profile?.ambulance_contact_phone ||
    profile?.ambulanceContactPhone;
  const neighbourPhone =
    profile?.neighbour_contact_phone ||
    profile?.neighbor_contact_phone ||
    profile?.emergency_neighbour_phone ||
    profile?.emergency_neighbor_phone ||
    profile?.neighbour_phone ||
    profile?.neighbor_phone;

  const openDialer = async (label, phone) => {
    if (!phone) {
      Alert.alert(
        `${label} contact unavailable`,
        `A ${label.toLowerCase()} phone number has not been added to the senior profile.`
      );
      return;
    }

    try {
      await Linking.openURL(`tel:${phone}`);
    } catch {
      Alert.alert(
        'Unable to open phone',
        'Please use your device phone app.'
      );
    }
  };

  const handleLanguagePress = () => {
    Alert.alert('Choose language', 'Translations are not enabled yet.', [
      { text: 'English' },
      { text: 'हिंदी' },
      { text: 'मराठी' },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleAlertSetup = () => {
    Alert.alert(
      'Guardian alerts are unavailable',
      'This build does not send emergency notifications. You can still add a family contact or call family directly.',
      [
        { text: 'Not now', style: 'cancel' },
        {
          text: 'Connect family',
          onPress: () => router.push('/(senior)/connections'),
        },
      ]
    );
  };

  if (isSending) {
    return (
      <Screen style={styles.sendingScreen}>
        <ScrollView
          contentContainerStyle={styles.sendingContent}
          showsVerticalScrollIndicator={false}
        >
          <ScreenHeader onLanguagePress={handleLanguagePress} />
          {incident?.isSimulated && (
            <Text style={styles.testBanner}>
              TEST FALL — no real notifications or calls
            </Text>
          )}
          <Text style={styles.sendingTitle}>
            {isFallCountdown ? 'DID YOU FALL?' : 'SOS SENDING'}
          </Text>
          <Text style={styles.sendingSubtitle}>
            {isFallCountdown ? 'Are you okay?' : 'Your help request is starting.'}
          </Text>
          <View
            style={styles.countdownRing}
            accessibilityRole="timer"
            accessibilityLabel={`${secondsLeft} seconds remaining`}
            accessibilityLiveRegion="assertive"
          >
            <Text style={styles.countdownNumber}>{secondsLeft}</Text>
            <Text style={styles.countdownUnit}>
              {secondsLeft === 1 ? 'SECOND' : 'SECONDS'}
            </Text>
          </View>
          <Text style={styles.countdownMessage}>
            Your SOS will activate when the timer ends.
          </Text>
          <Button
            label="CANCEL, I'M OK"
            onPress={handleCancelSending}
            accessibilityLabel="Cancel SOS. I'm okay."
            style={styles.cancelSendingButton}
            labelStyle={styles.actionButtonLabel}
          />
          <Text style={styles.deliveryNote}>
            {incident?.isSimulated
              ? 'Test only — no real notifications or calls.'
              : 'Guardian alerts are not configured in this build.'}
          </Text>
        </ScrollView>
      </Screen>
    );
  }

  return (
    <Screen style={isActive ? styles.activeScreen : styles.homeScreen}>
      <ScrollView
        contentContainerStyle={
          isActive ? styles.activeContent : styles.homeContent
        }
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader onLanguagePress={handleLanguagePress} />
        {isActive && (
          <>
            {incident?.isSimulated && (
              <Text style={styles.testBanner}>
                TEST SOS — no real notifications or calls
              </Text>
            )}
            <Text style={styles.activeTitle}>HELP IS ON THE WAY</Text>
          </>
        )}
        
        {incident?.isSimulated && __DEV__ && (
          <Text style={styles.homeTestBanner}>TEST ONLY — no real alerts</Text>
        )}
        {!isActive && (status === 'cancelled' || status === 'resolved') && (
          <Text style={styles.homeMessage}>
            {status === 'resolved'
              ? "You're marked safe. SOS is ready if you need help."
              : 'SOS cancelled. You can ask for help whenever you need it.'}
          </Text>
        )}
        {!isActive && (
          <View style={styles.sosButtonWrap}>
            <Button
              label="SOS — GET HELP"
              leftIcon="alert-circle"
              onPress={handleSOSPress}
              accessibilityLabel="SOS — get help"
              accessibilityHint="Starts a five-second countdown. Press Cancel, I'm OK to stop it."
              style={styles.sosButton}
              labelStyle={styles.sosButtonLabel}
            />
          </View>
        )}
        
        {isActive && (
          <Button
            label={`CALL ${contactName.toUpperCase()}`}
            leftIcon="call"
            onPress={handleCallFamily}
            accessibilityHint="Opens the device phone app. Confirm the call there."
            style={styles.homeCallButton}
            labelStyle={styles.homeCallButtonLabel}
          />
        )}
        <Button
          label="CALL NEIGHBOUR"
          leftIcon="call"
          onPress={() => openDialer('Neighbour', neighbourPhone)}
          style={styles.emergencyContactButton}
          labelStyle={styles.emergencyContactButtonLabel}
        />
        <Button
          label="CALL AMBULANCE"
          leftIcon="car"
          onPress={() => openDialer('Ambulance', ambulancePhone)}
          style={styles.emergencyContactButton}
          labelStyle={styles.emergencyContactButtonLabel}
        />
        <Button
          label="CALL HOSPITAL"
          leftIcon="medkit"
          onPress={() => openDialer('Hospital', hospitalPhone)}
          style={styles.emergencyContactButton}
          labelStyle={styles.emergencyContactButtonLabel}
        />
        <Button
          label="MY MEDICAL INFORMATION"
          leftIcon="medical"
          onPress={() => router.push('/(senior)/medical-info')}
          style={styles.secondaryButton}
          labelStyle={styles.secondaryButtonLabel}
        />
        <Button
          label="FIRST AID INSTRUCTIONS"
          leftIcon="bandage"
          onPress={() => router.push('/(senior)/first-aid')}
          style={styles.secondaryButton}
          labelStyle={styles.secondaryButtonLabel}
        />
        {incident?.isSimulated && __DEV__ && isActive && (
          <Button
            label="OPEN GUARDIAN TEST SCREEN"
            onPress={() => router.push('/(caretaker)/sos-incident?mode=test')}
            style={styles.guardianTestButton}
            labelStyle={styles.safeButtonLabel}
          />
        )}
        {isActive && (
          <Button
            label="I'M OK NOW"
            onPress={handleResolve}
            accessibilityHint="Asks you to confirm before ending this SOS."
            style={styles.safeButton}
            labelStyle={styles.safeButtonLabel}
          />
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  homeScreen: { backgroundColor: '#7A1018' },
  homeContent: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  screenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  homeTitle: {
    flex: 1,
    color: colors.surface,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1.5,
    textAlign: 'left',
  },
  languageButton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.surface,
  },
  setupBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF1C2',
    borderColor: '#A47B00',
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  setupText: {
    flex: 1,
    color: '#382A00',
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '800',
    marginHorizontal: spacing.sm,
  },
  setupButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  setupButtonText: {
    color: '#382A00',
    fontSize: 16,
    fontWeight: '900',
    textDecorationLine: 'underline',
  },
  homeTestBanner: {
    color: '#382A00',
    backgroundColor: '#FFF1C2',
    borderRadius: radius.md,
    padding: spacing.sm,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  homeMessage: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  sosButtonWrap: {
    width: '100%',
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  sosButton: {
    minHeight: 116,
    backgroundColor: '#B4232F',
    borderWidth: 4,
    borderColor: colors.surface,
    elevation: 5,
  },
  sosButtonLabel: {
    color: colors.surface,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '900',
  },
  homeCallButton: {
    minHeight: 64,
    backgroundColor: '#167342',
    borderRadius: radius.lg,
    marginBottom: spacing.md,
  },
  homeCallButtonLabel: {
    color: colors.surface,
    fontSize: 21,
    fontWeight: '900',
  },
  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    marginBottom: spacing.md,
  },
  statusTitle: {
    color: colors.textPrimary,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
    marginVertical: spacing.xs,
  },
  secondaryButton: {
    minHeight: 56,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: '#F3B1B6',
    marginBottom: spacing.sm,
  },
  secondaryButtonLabel: {
    color: '#7A1018',
    fontSize: 18,
    fontWeight: '900',
  },
  emergencyContactButton: {
    minHeight: 58,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: '#B4232F',
    marginBottom: spacing.sm,
  },
  emergencyContactButtonLabel: {
    color: '#8F1D27',
    fontSize: 19,
    fontWeight: '900',
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  quickLink: {
    minWidth: 140,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
  },
  quickLinkLabel: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  sendingScreen: { backgroundColor: '#B4232F' },
  sendingContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  sendingTitle: {
    color: colors.surface,
    fontSize: 38,
    lineHeight: 46,
    fontWeight: '900',
    textAlign: 'center',
  },
  sendingSubtitle: {
    color: colors.surface,
    fontSize: 23,
    lineHeight: 30,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  countdownRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 12,
    borderColor: colors.surface,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  countdownNumber: {
    color: colors.surface,
    fontSize: 76,
    fontWeight: '900',
  },
  countdownUnit: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  countdownMessage: {
    color: colors.surface,
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  cancelSendingButton: {
    minHeight: 76,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.surface,
    marginBottom: spacing.sm,
  },
  actionButtonLabel: {
    color: '#8F1D27',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
  },
  deliveryNote: {
    color: colors.surface,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: spacing.md,
  },
  activeScreen: { backgroundColor: '#B4232F' },
  activeContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  activeTitle: {
    color: colors.surface,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  checklist: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    gap: spacing.sm,
  },
  checklistCopy: { flex: 1 },
  checklistText: {
    color: colors.textPrimary,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '900',
  },
  checklistDetail: {
    color: colors.textPrimary,
    fontSize: 18,
    lineHeight: 23,
    marginTop: 2,
  },
  callButton: {
    minHeight: 66,
    backgroundColor: '#167342',
    marginBottom: spacing.sm,
  },
  callButtonLabel: {
    color: colors.surface,
    fontSize: 21,
    fontWeight: '900',
  },
  safeButton: {
    minHeight: 54,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  safeButtonLabel: {
    color: '#8F1D27',
    fontSize: 18,
    fontWeight: '900',
  },
  guardianTestButton: {
    minHeight: 54,
    backgroundColor: '#FFF1C2',
    marginTop: spacing.md,
  },
  testBanner: {
    color: '#382A00',
    backgroundColor: '#FFF1C2',
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});
