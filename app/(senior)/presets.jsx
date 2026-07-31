import { View, Text, StyleSheet } from 'react-native';

/**
 * Presets Screen – Placeholder
 *
 * This screen displays saved/preset destinations for one-tap navigation.
 *
 * Future implementation:
 * - List of saved preset destinations (Home, Hospital, Pharmacy, etc.)
 * - Add / edit / delete preset destinations
 * - One-tap "Navigate to preset" → starts navigation immediately
 * - Persist presets to Supabase user profile
 * - Caretaker can also configure presets from their dashboard
 */
export default function PresetsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Presets Screen</Text>
      <Text style={styles.description}>
        This screen will display saved preset destinations (e.g., Home, Hospital)
        for one-tap navigation by the senior user.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
