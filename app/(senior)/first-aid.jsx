import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import { FIRST_AID_GUIDANCE } from '@/data/firstAidGuidance';
import { colors, radius, spacing } from '@/theme';

export default function FirstAidScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const currentCard = FIRST_AID_GUIDANCE[activeIndex];

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>FIRST AID</Text>
        <Text style={styles.counter}>
          Instruction {activeIndex + 1} of {FIRST_AID_GUIDANCE.length}
        </Text>

        <View
          style={styles.instructionCard}
          accessibilityRole="summary"
          accessibilityLabel={`${currentCard.title}. ${currentCard.instruction}`}
        >
          <Text style={styles.cardTitle}>{currentCard.title}</Text>
          <Text style={styles.instruction}>{currentCard.instruction}</Text>
        </View>

        <Text style={styles.medicalReview}>
          TODO: needs medical review before release. These instructions do not
          replace emergency services or professional medical advice.
        </Text>

        <View style={styles.navigation}>
          <Button
            label="PREVIOUS"
            onPress={() =>
              setActiveIndex((index) => Math.max(index - 1, 0))
            }
            disabled={activeIndex === 0}
            style={styles.navigationButton}
            labelStyle={styles.buttonLabel}
          />
          <Button
            label="NEXT"
            onPress={() =>
              setActiveIndex((index) =>
                Math.min(index + 1, FIRST_AID_GUIDANCE.length - 1)
              )
            }
            disabled={activeIndex === FIRST_AID_GUIDANCE.length - 1}
            style={styles.navigationButton}
            labelStyle={styles.buttonLabel}
          />
        </View>

        <Button
          label="BACK TO SOS"
          onPress={() => router.replace('/(senior)/sos')}
          variant="outline"
          style={styles.backButton}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#7A1018' },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  title: {
    color: colors.surface,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
  },
  counter: {
    color: '#FFE6E8',
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  instructionCard: {
    minHeight: 270,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: '#F3B1B6',
    borderRadius: radius.xl,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '900',
    marginBottom: spacing.md,
  },
  instruction: {
    color: colors.textPrimary,
    fontSize: 22,
    lineHeight: 32,
    fontWeight: '600',
  },
  medicalReview: {
    color: '#FFE6E8',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    marginVertical: spacing.md,
  },
  navigation: { flexDirection: 'row', gap: spacing.sm },
  navigationButton: {
    flex: 1,
    minHeight: 62,
    backgroundColor: '#E11D2E',
  },
  buttonLabel: { color: colors.surface, fontSize: 17, fontWeight: '900' },
  backButton: { minHeight: 60, backgroundColor: colors.surface, marginTop: spacing.md },
});
