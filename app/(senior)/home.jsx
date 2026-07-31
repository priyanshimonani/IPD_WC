import { View, Text, StyleSheet } from 'react-native';

/**
 * Senior Home Screen – Placeholder
 *
 * This screen is the main dashboard for senior users.
 *
 * Future implementation:
 * - BLE device connection status indicator
 * - Quick-action buttons: "Go Home", "Set Destination", "SOS"
 * - Current GPS location display
 * - Last known device sync time
 * - Navigation to destination or presets
 */
export default function SeniorHomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.description}>
        This screen will display the senior user's main dashboard with BLE status,
        quick actions, and navigation entry point.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
