import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Easing,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

const STEPS = {
  awake: {
    title: 'Is she awake?',
    instruction: 'Speak loudly and gently tap her shoulder.',
    kind: 'question',
    yes: 'breathing',
    no: 'cpr',
    progress: 0,
  },
  breathing: {
    title: 'Is she breathing normally?',
    instruction: 'Look at her chest for 10 seconds.',
    kind: 'question',
    yes: 'bleeding',
    no: 'cpr',
    progress: 1,
  },
  cpr: {
    title: 'Start CPR',
    instruction: 'Push hard and fast in the centre of the chest, to the beat.',
    kind: 'cpr',
    next: 'bleeding',
    progress: 2,
  },
  bleeding: {
    title: 'Is she bleeding?',
    instruction: 'Look for bleeding. If you see blood, press firmly on the wound with a clean cloth.',
    kind: 'question',
    yes: 'bleeding-care',
    no: 'neck',
    progress: 3,
  },
  'bleeding-care': {
    title: 'Press on the wound',
    instruction: 'Press firmly with a clean cloth. Do not remove anything stuck in the wound.',
    kind: 'instruction',
    next: 'neck',
    progress: 3,
  },
  neck: {
    title: 'Neck or back pain?',
    instruction: 'Ask whether her neck, head or back hurts.',
    kind: 'question',
    yes: 'neck-care',
    no: 'comfortable',
    progress: 4,
  },
  'neck-care': {
    title: 'Keep her still',
    instruction: 'Do not move her. Keep her in the position you found her.',
    kind: 'instruction',
    next: 'comfortable',
    progress: 4,
  },
  comfortable: {
    title: 'Keep her comfortable',
    instruction: 'Keep her still and warm. Stay with her. Help is coming.',
    kind: 'finish',
    progress: 5,
  },
};

export default function FirstAidScreen() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState('awake');
  const [history, setHistory] = useState([]);
  const beatScale = useRef(new Animated.Value(0.8)).current;
  const step = STEPS[activeStep];

  useEffect(() => {
    if (step.kind !== 'cpr') {
      beatScale.stopAnimation();
      beatScale.setValue(0.8);
      return undefined;
    }
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(beatScale, {
          toValue: 1.1,
          duration: 270,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(beatScale, {
          toValue: 0.8,
          duration: 275,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [activeStep, beatScale, step.kind]);

  const moveTo = (nextStep) => {
    if (!nextStep) return;
    setHistory((items) => [...items, activeStep]);
    setActiveStep(nextStep);
  };

  const goBack = () => {
    if (!history.length) {
      router.replace({ pathname: '/(senior)/sos', params: { view: 'help' } });
      return;
    }
    setActiveStep(history[history.length - 1]);
    setHistory((items) => items.slice(0, -1));
  };

  const callEmergencyServices = async () => {
    try {
      await Linking.openURL('tel:112');
    } catch {
      Alert.alert('Call 112', 'Please use your phone app to call 112.');
    }
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>First aid</Text>
        <Text style={styles.progressLabel}>
          Step {step.progress + 1} of 6 · {step.title}
        </Text>
        <View style={styles.dots} accessibilityLabel={`Step ${step.progress + 1} of 6`}>
          {Array.from({ length: 6 }, (_, index) => (
            <View
              key={index}
              style={[styles.dot, index === step.progress && styles.activeDot]}
              accessibilityLabel={index === step.progress ? `Current step ${index + 1}` : undefined}
            />
          ))}
        </View>

        <View style={styles.instructionCard} accessibilityRole="summary">
          {step.kind === 'cpr' ? (
            <Animated.View style={[styles.beat, { transform: [{ scale: beatScale }] }]}>
              <Ionicons name="heart" size={42} color={colors.surface} />
            </Animated.View>
          ) : null}
          <Text style={styles.cardTitle}>{step.title}</Text>
          <Text style={styles.instruction}>{step.instruction}</Text>
          {step.kind === 'cpr' ? (
            <Button
              label="Call 112"
              leftIcon="call"
              onPress={callEmergencyServices}
              style={styles.callButton}
              labelStyle={styles.callButtonLabel}
            />
          ) : null}
        </View>

        {step.kind === 'question' ? (
          <View style={styles.answerButtons}>
            <Button
              label="Yes"
              leftIcon="checkmark-circle"
              onPress={() => moveTo(step.yes)}
              style={styles.yesButton}
              labelStyle={styles.answerLabel}
            />
            <Button
              label="No"
              leftIcon="close-circle"
              onPress={() => moveTo(step.no)}
              style={styles.noButton}
              labelStyle={styles.answerLabel}
            />
          </View>
        ) : (
          <View style={styles.navigation}>
            <Button
              label="Back"
              leftIcon="arrow-back"
              onPress={goBack}
              style={styles.navButton}
              labelStyle={styles.navLabel}
            />
            <Button
              label={step.kind === 'finish' ? 'Done' : 'Next'}
              rightIcon={step.kind === 'finish' ? 'checkmark' : 'arrow-forward'}
              onPress={() => (step.next ? moveTo(step.next) : router.replace({ pathname: '/(senior)/sos', params: { view: 'help' } }))}
              style={styles.navButton}
              labelStyle={styles.navLabel}
            />
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#EEF1F4' },
  content: { flexGrow: 1, padding: spacing.md, paddingBottom: spacing.xl },
  title: { color: colors.textPrimary, fontSize: 28, lineHeight: 36, fontWeight: '900' },
  progressLabel: { color: colors.textSecondary, fontSize: 18, lineHeight: 25, fontWeight: '800', marginTop: spacing.xs },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginVertical: spacing.md },
  dot: { width: 13, height: 13, borderRadius: radius.full, backgroundColor: '#C9D1D9' },
  activeDot: { backgroundColor: colors.textPrimary, width: 22 },
  instructionCard: {
    flexGrow: 1,
    minHeight: 300,
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  beat: {
    width: 90,
    height: 90,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    backgroundColor: '#D92D20',
    marginBottom: spacing.md,
  },
  cardTitle: { color: colors.textPrimary, fontSize: 28, lineHeight: 36, fontWeight: '900', marginBottom: spacing.sm },
  instruction: { color: colors.textPrimary, fontSize: 21, lineHeight: 30, fontWeight: '600' },
  answerButtons: { gap: spacing.sm },
  yesButton: { minHeight: 64, backgroundColor: '#157347' },
  noButton: { minHeight: 64, backgroundColor: colors.textPrimary },
  answerLabel: { color: colors.surface, fontSize: 20, fontWeight: '900' },
  callButton: { minHeight: 64, backgroundColor: '#D92D20', marginTop: spacing.md },
  callButtonLabel: { color: colors.surface, fontSize: 20, fontWeight: '900' },
  navigation: { flexDirection: 'row', gap: spacing.sm },
  navButton: { flex: 1, minHeight: 56, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider },
  navLabel: { color: colors.textPrimary, fontSize: 18, fontWeight: '900' },
});
