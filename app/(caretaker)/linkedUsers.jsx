import { View, Text, StyleSheet } from 'react-native';

/**
 * Linked Users Screen – Placeholder
 *
 * This screen manages the caretaker's linked senior users.
 *
 * Future implementation:
 * - List of linked senior accounts with connection status
 * - Invite new senior user via email / QR code
 * - Remove / unlink a senior user
 * - View individual senior profile and device info
 * - Manage caretaker permissions per senior (view location, receive alerts)
 */
export default function LinkedUsersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Linked Users Screen</Text>
      <Text style={styles.description}>
        This screen will display all senior users linked to the caretaker's account,
        with options to add, remove, or manage permissions.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
