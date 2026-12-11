import React, { useEffect } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import { useAuthStore, useConnectionStore } from '@/store';
import { colors, radius, spacing } from '@/theme';
import { Ionicons } from '@expo/vector-icons';

const valueFrom = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== '');

const displayValue = (value, fallback = '—') => {
  if (value === undefined || value === null || value === '') return fallback;
  if (Array.isArray(value)) return value.length > 0 ? value.join(', ') : fallback;
  return String(value);
};

function InfoCard({ icon, label, value, warning = false, wide = false }) {
  return (
    <View style={[styles.infoCard, wide && styles.wideCard, warning && styles.warningCard]}>
      <View style={styles.infoLabelRow}>
        <Ionicons
          name={icon}
          size={22}
          color={warning ? '#B3261E' : colors.textSecondary}
        />
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      <Text style={[styles.infoValue, warning && styles.warningValue]}>{value}</Text>
    </View>
  );
}

function CallButton({ label, onPress, emergency = false }) {
  return (
    <Button
      label={label}
      leftIcon="call"
      onPress={onPress}
      style={[styles.actionButton, emergency ? styles.emergencyButton : styles.familyButton]}
      labelStyle={styles.actionButtonLabel}
    />
  );
}

export default function SeniorMedicalInfoScreen() {
  const router = useRouter();
  const profile = useAuthStore((state) => state.profile);
  const caregivers = useConnectionStore((state) => state.connectedCaregivers);
  const loadConnectedCaregivers = useConnectionStore(
    (state) => state.loadConnectedCaregivers
  );

  useEffect(() => {
    if (caregivers.length === 0) loadConnectedCaregivers();
  }, [caregivers.length, loadConnectedCaregivers]);

  const primaryFamily = caregivers[0];
  const familyName =
    valueFrom(profile?.emergency_contact_name, profile?.emergencyContactName, primaryFamily?.caregiver_name) || 'Priya';
  const familyPhone =
    valueFrom(profile?.emergency_contact_phone, profile?.emergencyContactPhone, primaryFamily?.caregiver_phone) || null;
  const neighbourName =
    valueFrom(profile?.neighbour_contact_name, profile?.neighbor_contact_name) || 'Mrs. Kapoor';
  const neighbourPhone =
    valueFrom(profile?.neighbour_contact_phone, profile?.neighbor_contact_phone, profile?.neighbour_phone, profile?.neighbor_phone) || null;
  const ambulancePhone =
    valueFrom(profile?.ambulance_phone, profile?.ambulancePhone, profile?.ambulance_contact_phone) || '108';
  const hospitalPhone =
    valueFrom(profile?.preferred_hospital_phone, profile?.preferredHospitalPhone, profile?.hospital_phone) || null;
  const bloodThinners = valueFrom(
    profile?.blood_thinners,
    profile?.bloodThinners,
    profile?.blood_thinner_medication
  ) || 'Warfarin. May bleed heavily.';
  const address = valueFrom(profile?.address, profile?.home_address, profile?.senior_address) ||
    'Flat 4A, Lotus Heights, Andheri West';

  const callContact = async (name, phone) => {
    if (!phone) {
      Alert.alert(`${name} contact unavailable`, 'A phone number has not been added.');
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

  return (
    <Screen style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>I need help. Please read this.</Text>
        <View style={styles.infoGrid}>
          <InfoCard
            icon="person-circle-outline"
            label="Name and age"
            value={`${displayValue(profile?.full_name || profile?.name, 'Kamala Sharma')}, ${displayValue(profile?.age, '74')}`}
            wide
          />
          <InfoCard
            icon="chatbubbles-outline"
            label="Speaks"
            value={displayValue(profile?.languages || profile?.language, 'Hindi, Marathi')}
          />
          <InfoCard
            icon="water-outline"
            label="Blood group"
            value={displayValue(profile?.blood_group || profile?.bloodType, 'B+')}
          />
          <InfoCard
            icon="warning-outline"
            label="Takes blood thinners"
            value={bloodThinners}
            warning
            wide
          />
          <InfoCard
            icon="fitness-outline"
            label="Conditions"
            value={displayValue(
              profile?.medical_conditions || profile?.medicalConditions || profile?.medical_notes,
              'Diabetes, high blood pressure'
            )}
            wide
          />
          <InfoCard
            icon="alert-circle-outline"
            label="Allergies"
            value={displayValue(profile?.allergies || profile?.allergy, 'Penicillin')}
            warning
            wide
          />
          <InfoCard icon="location-outline" label="Address" value={address} wide />
        </View>

        <View style={styles.actionGroup}>
          <CallButton label="Ambulance · 108" emergency onPress={() => callContact('Ambulance', ambulancePhone)} />
          <CallButton
            label="Hospital"
            emergency
            onPress={() => callContact('Hospital', hospitalPhone)}
          />
          <CallButton label={`Call ${familyName}`} onPress={() => callContact(familyName, familyPhone)} />
          <CallButton label="Call neighbour" onPress={() => callContact('Neighbour', neighbourPhone)} />
        </View>

        <Button
          label="First aid steps"
          leftIcon="bandage"
          onPress={() => router.push('/(senior)/first-aid')}
          style={styles.firstAidButton}
          labelStyle={styles.firstAidButtonLabel}
        />
        <Button
          label="Back to help"
          leftIcon="arrow-back"
          onPress={() => router.replace({ pathname: '/(senior)/sos', params: { view: 'help' } })}
          style={styles.backButton}
          labelStyle={styles.backButtonLabel}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#EEF1F4' },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '900',
    marginBottom: spacing.md,
  },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  infoCard: {
    flexGrow: 1,
    flexBasis: '47%',
    minWidth: 140,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  wideCard: { flexBasis: '100%' },
  warningCard: { backgroundColor: '#FEF3F2', borderColor: '#D92D20', borderWidth: 2 },
  infoLabelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  infoLabel: { color: colors.textSecondary, fontSize: 18, lineHeight: 24, fontWeight: '800', flexShrink: 1 },
  infoValue: { color: colors.textPrimary, fontSize: 19, lineHeight: 26, fontWeight: '800', marginTop: spacing.xs },
  warningValue: { color: '#8A1C14' },
  actionGroup: { marginTop: spacing.md, gap: spacing.sm },
  actionButton: { minHeight: 64, borderRadius: radius.md },
  emergencyButton: { backgroundColor: '#D92D20' },
  familyButton: { backgroundColor: '#157347' },
  actionButtonLabel: { color: colors.surface, fontSize: 19, fontWeight: '900' },
  firstAidButton: { minHeight: 64, marginTop: spacing.md, backgroundColor: '#D92D20' },
  firstAidButtonLabel: { color: colors.surface, fontSize: 20, fontWeight: '900' },
  backButton: { minHeight: 56, marginTop: spacing.sm, backgroundColor: colors.surface },
  backButtonLabel: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },
});
