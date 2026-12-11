/**
 * app/(caretaker)/location.jsx
 *
 * Caregiver Location screen — mock map + safe zones management.
 * Future: replace CaretakerMapPlaceholder with react-native-maps MapView.
 */

import React from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { CaretakerMapPlaceholder, SafeZoneCard } from '@/components/caretaker';
import { SectionHeader } from '@/components/senior';
import { useCaregiverStore, useConnectionStore } from '@/store';
import { DEMO_SENIOR } from '@/utils/demoSenior';

export default function CaretakerLocationScreen() {
  const safeZones = useCaregiverStore((s) => s.safeZones);
  const connectedSeniors = useConnectionStore((s) => s.connectedSeniors);
  const senior = connectedSeniors.length > 0 ? connectedSeniors[0] : DEMO_SENIOR;
  const seniorName = senior?.senior_name?.split(' ')[0] || 'Your senior';

  const handleAddZone = () => {
    Alert.alert(
      'Add Safe Zone',
      'Safe zone creation form — GPS integration coming soon.',
      [{ text: 'OK' }]
    );
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.pageHeader}>
          <Title style={styles.pageTitle}>Location</Title>
          <Body color={colors.textSecondary}>
            {seniorName}'s current location and safe zones.
          </Body>
        </View>

        {/* Mock map */}
        <SectionHeader title="Current Location" />
        <CaretakerMapPlaceholder
          seniorName={seniorName}
          address={senior?.address || 'Lotus Heights, Andheri West'}
          status={senior?.status || 'safe'}
          zones={safeZones}
          height={280}
        />

        {/* Location info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="location" size={16} color={colors.primaryBlue} />
            <Body style={styles.infoText}>{senior?.address || 'Lotus Heights, Andheri West'}</Body>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={16} color={colors.primaryTeal} />
            <Body style={styles.infoText}>Last updated: {senior?.lastSeen || '2 min ago'}</Body>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="shield-checkmark" size={16} color={colors.success} />
            <Body style={[styles.infoText, { color: colors.success }]}>Inside safe zone: Home</Body>
          </View>
        </View>

        {/* Safe zones */}
        <SectionHeader
          title="Safe Zones"
          actionLabel="+ Add Zone"
          onActionPress={handleAddZone}
        />
        {safeZones.map((zone) => (
          <SafeZoneCard
            key={zone.id}
            zone={zone}
            onEdit={() => Alert.alert('Edit Safe Zone', 'GPS zone editor — coming soon.')}
          />
        ))}

        <View style={{ height: 80 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 120 },
  pageHeader: { marginBottom: spacing.md },
  pageTitle: { fontSize: 28, fontWeight: '800', marginBottom: 2 },
  infoCard: {
    backgroundColor: colors.surface, borderRadius: radius.xl,
    padding: spacing.md, marginBottom: spacing.md,
    borderWidth: 1, borderColor: colors.divider, gap: spacing.xs,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  infoText: { fontSize: 14, fontWeight: '600' },
});
