import { View, Text, StyleSheet } from 'react-native';

/**
 * Destination Screen – Placeholder
 *
 * This screen allows the senior user to search for and select a destination.
 *
 * Future implementation:
 * - Search bar with Google Places Autocomplete
 * - Map view centered on current GPS location
 * - Tap-to-select destination on map
 * - Recent destinations list
 * - "Start Navigation" button → navigates to (senior)/navigation
 */
export default function DestinationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Destination Screen</Text>
      <Text style={styles.description}>
        This screen will display a map with search functionality to allow
        the senior user to select a destination for navigation.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
