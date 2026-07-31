import { View, Text, StyleSheet } from 'react-native';

/**
 * Caretaker Dashboard Screen – Placeholder
 *
 * This screen is the main overview for caretaker users.
 *
 * Future implementation:
 * - List of all linked senior users with live status cards
 * - Quick status: last known location, battery level, BLE connectivity
 * - Unread alert badge / recent alert summary
 * - Quick-access buttons: View Live Location, View Alerts
 * - Supabase Realtime subscription for live updates
 */
export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard Screen</Text>
      <Text style={styles.description}>
        This screen will display the caretaker's overview of all linked senior users,
        their live status, and a summary of recent alerts.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
