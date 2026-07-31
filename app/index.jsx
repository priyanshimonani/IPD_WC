import { Redirect } from 'expo-router';

/**
 * App entry point.
 * TODO: Replace this redirect with auth-check logic once authentication
 * is implemented. Redirect to (auth)/login if no session, or to the
 * appropriate role-based group ((senior) or (caretaker)) if authenticated.
 */
export default function Index() {
  // Placeholder: always redirects to login for now
  return <Redirect href="/(auth)/login" />;
}
