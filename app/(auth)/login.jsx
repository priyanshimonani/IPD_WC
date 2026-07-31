import { View, Text, StyleSheet } from 'react-native';

/**
 * Login Screen – Placeholder
 *
 * This screen will allow users (senior or caretaker) to sign in
 * with their email and password via Supabase Auth.
 *
 * Future implementation:
 * - Email + password input fields
 * - "Forgot password" link → password reset flow
 * - Sign in button → authService.signIn()
 * - Navigate to (senior)/home or (caretaker)/dashboard based on role
 * - Error display for invalid credentials
 */
export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Screen</Text>
      <Text style={styles.description}>
        This screen will display the sign-in form for senior users and caretakers.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
