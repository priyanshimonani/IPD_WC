import { Stack } from 'expo-router';

/**
 * Caretaker route group layout.
 * Contains: dashboard, liveLocation, alerts, linkedUsers, safeZone, profile
 *
 * TODO: Add auth guard — redirect to (auth)/login if no valid session.
 * TODO: Verify user role === 'caretaker', redirect seniors to (senior)/home.
 */
export default function CaretakerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    />
  );
}
