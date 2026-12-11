/**
 * app/(senior)/_layout.jsx
 *
 * Senior Experience Tabs Navigation Layout.
 * Renders the 4 human-centric destinations (Home, Journey, Location, Profile)
 * using the custom accessible BottomNavigation bar.
 */

import React, { useEffect, useState } from 'react';
import { Tabs, router } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { BottomNavigation } from '@/components/senior';
import { colors } from '@/theme';
import { authService } from '@/services/authService';

export default function SeniorLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomNavigation {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="journey" options={{ title: 'Journey' }} />
      <Tabs.Screen name="location" options={{ title: 'Location' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="ble-test" options={{ href: null, title: 'My Watch' }} />

      {/* Hidden Screens (not in bottom tab bar) */}
      <Tabs.Screen
        name="destinations"
        options={{ href: null, title: 'Saved Places' }}
      />
      <Tabs.Screen
        name="settings"
        options={{ href: null, title: 'Settings' }}
      />
      <Tabs.Screen
        name="sos"
        options={{ href: null, title: 'Emergency SOS' }}
      />
      <Tabs.Screen
        name="medical-info"
        options={{ href: null, title: 'Medical Information' }}
      />
      <Tabs.Screen
        name="first-aid"
        options={{ href: null, title: 'First Aid' }}
      />

      {/* Legacy redirects hidden from tab bar */}
      <Tabs.Screen name="navigation" options={{ href: null }} />
      <Tabs.Screen name="destination" options={{ href: null }} />
      <Tabs.Screen name="presets" options={{ href: null }} />
    </Tabs>
  );
}
