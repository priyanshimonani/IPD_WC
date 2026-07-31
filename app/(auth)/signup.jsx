import { View, Text, StyleSheet } from 'react-native';

/**
 * Sign Up Screen – Placeholder
 *
 * This screen will allow new users to create a WearCare account.
 *
 * Future implementation:
 * - Name, email, password input fields
 * - Role selector: Senior / Caretaker
 * - Sign up button → authService.signUp()
 * - Redirect to role-appropriate home screen on success
 * - Validation and error display
 */
export default function SignupScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up Screen</Text>
      <Text style={styles.description}>
        This screen will display the account creation form with role selection (Senior or Caretaker).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
