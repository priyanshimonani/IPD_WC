import { Stack } from 'expo-router';

/**
 * Senior route group layout.
 * Contains: home, destination, navigation, presets, sos, profile
 *
 * TODO: Add auth guard — redirect to (auth)/login if no valid session.
 * TODO: Initialize BLE manager and request permissions on mount.
 */
export default function SeniorLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    />
  );
}
