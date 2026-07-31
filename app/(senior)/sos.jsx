import { View, Text, StyleSheet } from 'react-native';

/**
 * SOS Screen – Placeholder
 *
 * This screen provides the emergency alert trigger for senior users.
 *
 * Future implementation:
 * - Large, prominent SOS button
 * - Countdown confirmation (5 seconds to cancel) to prevent false triggers
 * - On confirm: alertService.createSOSAlert() → persists to Supabase
 * - Sends BLE SOS command to ESP32 device
 * - Triggers push notification to all linked caretakers
 * - Displays list of emergency contacts
 * - Auto-triggers on fall detection from ESP32 (passive entry)
 */
export default function SOSScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SOS Screen</Text>
      <Text style={styles.description}>
        This screen will display the emergency SOS trigger with a confirmation
        countdown and notify all linked caretakers immediately.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
