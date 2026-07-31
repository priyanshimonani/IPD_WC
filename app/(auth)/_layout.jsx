import { Stack } from 'expo-router';

/**
 * Auth route group layout.
 * Contains: login, signup
 *
 * TODO: Add redirect logic — if user is already authenticated,
 * redirect to the appropriate role-based group.
 */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    />
  );
}
