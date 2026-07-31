/**
 * app/(auth)/signup.jsx
 *
 * Legacy route preserved for backward compatibility.
 * Redirects to the canonical registration screen at /(auth)/register.
 */

import { Redirect } from 'expo-router';

export default function SignupRedirect() {
  return <Redirect href="/(auth)/register" />;
}
