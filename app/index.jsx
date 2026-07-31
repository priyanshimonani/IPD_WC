import { Redirect } from 'expo-router';

/**
 * App entry point.
 * Directs to the splash screen which begins the authentication flow.
 *
 * Future: Replace with auth-check logic — redirect to (auth)/splash if no session,
 * or to the appropriate role-based group ((senior) or (caretaker)) if authenticated.
 */
export default function Index() {
  return <Redirect href="/(auth)/splash" />;
}
