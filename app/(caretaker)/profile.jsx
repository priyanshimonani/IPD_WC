import { View, Text, StyleSheet } from 'react-native';

/**
 * Caretaker Profile Screen – Placeholder
 *
 * This screen displays and allows editing of the caretaker's profile.
 *
 * Future implementation:
 * - Display name, profile photo, contact information
 * - Edit profile details → saved to Supabase
 * - Notification preferences (which alert types to receive, quiet hours)
 * - View and manage linked senior users (shortcut to Linked Users screen)
 * - App settings
 * - Sign out button → authService.signOut()
 */
export default function CaretakerProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>
      <Text style={styles.description}>
        This screen will display the caretaker's profile, notification preferences,
        linked seniors, and account settings.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
