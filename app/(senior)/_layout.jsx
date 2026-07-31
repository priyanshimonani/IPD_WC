/**
 * app/(senior)/_layout.jsx
 *
 * Senior Experience Tabs Navigation Layout.
 * Renders the 4 human-centric destinations (Home, Journey, Location, Profile)
 * using the custom accessible BottomNavigation bar.
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { BottomNavigation } from '@/components/senior';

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

      {/* Legacy redirects hidden from tab bar */}
      <Tabs.Screen name="navigation" options={{ href: null }} />
      <Tabs.Screen name="destination" options={{ href: null }} />
      <Tabs.Screen name="presets" options={{ href: null }} />
    </Tabs>
  );
}
