import React, { useEffect } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { Button } from '@/components/ui';
import {
  useAuthStore,
  useConnectionStore,
  useMedicationStore,
} from '@/store';
import { colors, radius, spacing } from '@/theme';

const valueFrom = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== '');

const displayValue = (value) => {
  if (value === undefined || value === null || value === '') return 'Not provided';
  if (Array.isArray(value)) return value.length > 0 ? value.join(', ') : 'Not provided';
  return String(value);
};

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function SeniorMedicalInfoScreen() {
  const router = useRouter();
  const profile = useAuthStore((state) => state.profile);
  const caregivers = useConnectionStore((state) => state.connectedCaregivers);
  const loadConnectedCaregivers = useConnectionStore(
    (state) => state.loadConnectedCaregivers
  );
  const medications = useMedicationStore((state) => state.medications);

  useEffect(() => {
    if (caregivers.length === 0) loadConnectedCaregivers();
  }, [caregivers.length, loadConnectedCaregivers]);

  const profileId = profile?.id || profile?.senior_id;
  const activeMedications = profileId
    ? medications.filter(
        (medication) =>
          medication.status === 'active' &&
          String(medication.seniorId || medication.senior_id) === String(profileId)
      )
    : [];
  const conditions = valueFrom(
    profile?.medical_conditions,
    profile?.medicalConditions,
    profile?.medicalNotes,
    profile?.medical_notes
  );
  const allergies = valueFrom(profile?.allergies, profile?.allergy);
  const bloodGroup = valueFrom(profile?.blood_group, profile?.bloodType);
  const emergencyName = valueFrom(
    profile?.emergency_contact_name,
    profile?.emergencyContactName
  );
  const emergencyPhone = valueFrom(
    profile?.emergency_contact_phone,
    profile?.emergencyContactPhone
  );
  const emergencyContacts = caregivers;

  const callContact = (name, phone) => {
    if (!phone) {
      Alert.alert('Contact unavailable', 'A phone number is not available.');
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
        <Text style={styles.title}>MY MEDICAL INFORMATION</Text>
        <Text style={styles.subtitle}>
          Show this screen to a bystander or medical professional.
        </Text>

        <View style={styles.card}>
          <InfoRow
            label="Name"
            value={displayValue(profile?.full_name || profile?.name)}
          />
          <InfoRow label="Age" value={displayValue(profile?.age)} />
          <InfoRow label="Blood group" value={displayValue(bloodGroup)} />
          <InfoRow
            label="Medical conditions"
            value={displayValue(conditions)}
          />
          <InfoRow label="Allergies" value={displayValue(allergies)} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>CURRENT MEDICATIONS</Text>
          {activeMedications.length ? (
            activeMedications.map((medication) => (
              <InfoRow
                key={medication.id}
                label={`${medication.name}${medication.dosage ? ` — ${medication.dosage}` : ''}`}
                value={[
                  medication.frequency,
                  medication.instructions,
                ]
                  .filter(Boolean)
                  .join(' • ')}
              />
            ))
          ) : (
            <InfoRow
              label="Medication list"
              value="Not provided for this profile."
            />
          )}
          <Text style={styles.note}>
            Medication details come from the WearCare record and may be
            incomplete or outdated. Verify with the person or their clinician.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>EMERGENCY CONTACTS</Text>
          {emergencyName || emergencyPhone ? (
            <View style={styles.contact}>
              <InfoRow
                label={displayValue(emergencyName)}
                value={displayValue(emergencyPhone)}
              />
              <Button
                label="CALL EMERGENCY CONTACT"
                onPress={() =>
                  callContact(
                    emergencyName || 'emergency contact',
                    emergencyPhone
                  )
                }
                style={styles.callButton}
                labelStyle={styles.buttonLabel}
              />
            </View>
          ) : null}
          {emergencyContacts.length ? (
            emergencyContacts.map((contact, index) => (
              <View
                key={
                  contact.id ||
                  contact.caregiver_id ||
                  contact.caregiver_phone ||
                  index
                }
                style={styles.contact}
              >
                <InfoRow
                  label={displayValue(contact.caregiver_name)}
                  value={displayValue(contact.caregiver_phone)}
                />
                <Button
                  label={`CALL ${String(contact.caregiver_name || 'FAMILY').toUpperCase()}`}
                  onPress={() =>
                    callContact(
                      contact.caregiver_name || 'family',
                      contact.caregiver_phone
                    )
                  }
                  style={styles.callButton}
                  labelStyle={styles.buttonLabel}
                />
              </View>
            ))
          ) : !emergencyName && !emergencyPhone ? (
            <InfoRow
              label="Emergency contacts"
              value="No contacts are available in this profile."
            />
          ) : null}
        </View>

        <Button
          label="FIRST AID / EMERGENCY INSTRUCTIONS"
          onPress={() => router.push('/(senior)/first-aid')}
          style={styles.firstAidButton}
          labelStyle={styles.buttonLabel}
        />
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
  content: { padding: spacing.lg, paddingBottom: spacing.xl },
  title: {
    color: colors.surface,
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: '#FFE6E8',
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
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
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  infoValue: { color: colors.textPrimary, fontSize: 19, lineHeight: 27 },
  note: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.md,
  },
  contact: { marginBottom: spacing.md },
  callButton: { backgroundColor: colors.primaryBlue, minHeight: 62, marginTop: spacing.sm },
  firstAidButton: {
    backgroundColor: colors.primaryBlue,
    minHeight: 68,
    marginBottom: spacing.sm,
  },
  buttonLabel: { color: colors.surface, fontSize: 17, fontWeight: '900' },
  backButton: { minHeight: 60, backgroundColor: colors.surface },
});
