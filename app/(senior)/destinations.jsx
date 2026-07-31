/**
 * app/(senior)/destinations.jsx
 *
 * Senior Saved Places Management Screen (Home, Hospital, Pharmacy, Family).
 * Allows adding, editing, or deleting saved places for quick journey guidance.
 */

import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '@/theme';
import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';
import { DestinationCard, EmptyState, SectionHeader } from '@/components/senior';
import { useCompanionStore } from '@/store';

export default function SeniorDestinationsScreen() {
  const router = useRouter();
  const destinations = useCompanionStore((state) => state.destinations);
  const addDestination = useCompanionStore((state) => state.addDestination);
  const removeDestination = useCompanionStore((state) => state.removeDestination);
  const startGuidance = useCompanionStore((state) => state.startGuidance);

  const handleAddPlace = () => {
    Alert.alert(
      'Add Saved Place',
      'Choose a preset destination type to add to your quick list.',
      [
        {
          text: 'Family Member House',
          onPress: () =>
            addDestination({
              title: 'John’s House',
              address: '512 Cedar St, Greenwood',
              eta: '10 min',
              distance: '0.7 km',
              icon: 'heart',
            }),
        },
        {
          text: 'Community Center',
          onPress: () =>
            addDestination({
              title: 'Greenwood Senior Center',
              address: '100 Park Ave, Greenwood',
              eta: '18 min',
              distance: '1.4 km',
              icon: 'people',
            }),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleEditPlace = (place) => {
    Alert.alert('Edit Destination', `Updating details for ${place.title}.`);
  };

  const handleRemovePlace = (place) => {
    Alert.alert(
      'Remove Place',
      `Are you sure you want to remove "${place.title}" from saved places?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeDestination(place.id),
        },
      ]
    );
  };

  const handleNavigateTo = (place) => {
    startGuidance(place);
    router.push('/(senior)/journey');
  };

  return (
    <Screen style={styles.screen}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backBtn}
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={colors.textPrimary}
          />
        </Pressable>
        <Title style={styles.headerTitle}>Saved Places</Title>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SectionHeader
          title="Quick Destinations"
          subtitle="One-tap navigation for your daily routines"
        />

        {destinations.length === 0 ? (
          <EmptyState
            title="No Saved Places"
            subtitle="Add your favorite destinations for fast guidance."
            actionLabel="Add Place"
            onActionPress={handleAddPlace}
          />
        ) : (
          destinations.map((place) => (
            <DestinationCard
              key={place.id}
              title={place.title}
              address={place.address}
              eta={place.eta}
              distance={place.distance}
              icon={place.icon}
              isHome={place.isHome}
              onNavigate={() => handleNavigateTo(place)}
              onEdit={() => handleEditPlace(place)}
              onRemove={() => handleRemovePlace(place)}
            />
          ))
        )}

        <View style={styles.addBtnWrap}>
          <Button
            label="+ Add Saved Place"
            onPress={handleAddPlace}
            variant="outline"
            fullWidth
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    backgroundColor: colors.surface,
  },
  backBtn: {
    padding: spacing.xs,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  placeholder: {
    width: 36,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 80,
  },
  addBtnWrap: {
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
});
