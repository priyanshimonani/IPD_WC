import { View, Text, StyleSheet } from 'react-native';

/**
 * Navigation Screen – Placeholder
 *
 * This screen displays the active turn-by-turn navigation experience.
 *
 * Future implementation:
 * - Full-screen map with route polyline overlay
 * - Current instruction panel (turn direction + distance)
 * - BLE command dispatch (LEFT / RIGHT / STRAIGHT / ARRIVED)
 * - Off-route detection and rerouting
 * - ETA and remaining distance display
 * - "Stop Navigation" button
 * - SOS quick-access button
 */
export default function NavigationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Navigation Screen</Text>
      <Text style={styles.description}>
        This screen will display the active turn-by-turn navigation map
        and send BLE commands (LEFT / RIGHT / STRAIGHT) to the ESP32 device.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
