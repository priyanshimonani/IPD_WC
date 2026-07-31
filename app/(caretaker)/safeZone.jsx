import { View, Text, StyleSheet } from 'react-native';

/**
 * Safe Zone Screen – Placeholder
 *
 * This screen allows caretakers to define and manage geofenced safe zones
 * for linked senior users.
 *
 * Future implementation:
 * - Map interface to draw circular or polygon safe zones
 * - Set zone name, radius, and address
 * - Enable / disable safe zone monitoring per senior
 * - Configure alert behavior: notify on entry, exit, or both
 * - Persist safe zones to Supabase
 * - View current senior position relative to safe zone boundary
 */
export default function SafeZoneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Safe Zone Screen</Text>
      <Text style={styles.description}>
        This screen will allow caretakers to define geofenced safe zones on a map
        and receive alerts when a senior enters or exits the zone.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
