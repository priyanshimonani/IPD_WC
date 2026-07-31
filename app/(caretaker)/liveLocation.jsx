import { View, Text, StyleSheet } from 'react-native';

/**
 * Live Location Screen – Placeholder
 *
 * This screen shows the caretaker the real-time location of a linked senior.
 *
 * Future implementation:
 * - Full-screen map centered on the senior's current GPS position
 * - Real-time location updates via Supabase Realtime
 * - Safe zone boundary overlay on the map
 * - Location accuracy indicator
 * - Speed and heading display
 * - Location history trail (breadcrumb path)
 * - Last updated timestamp
 */
export default function LiveLocationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Location Screen</Text>
      <Text style={styles.description}>
        This screen will display the real-time GPS location of a linked senior
        on a map with safe zone overlay and location history trail.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
