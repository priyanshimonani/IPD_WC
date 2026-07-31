import { View, Text, StyleSheet } from 'react-native';

/**
 * Senior Profile Screen – Placeholder
 *
 * This screen displays and allows editing of the senior user's profile.
 *
 * Future implementation:
 * - Display name, profile photo, emergency contact info
 * - Edit profile details → saved to Supabase
 * - View linked caretakers
 * - BLE device pairing management (pair / unpair ESP32)
 * - App settings (notification preferences, units)
 * - Sign out button → authService.signOut()
 */
export default function SeniorProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>
      <Text style={styles.description}>
        This screen will display the senior user's profile, linked caretakers,
        paired ESP32 device, and account settings.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, color: '#1a1a2e' },
  description: { fontSize: 15, color: '#6c757d', textAlign: 'center', lineHeight: 22 },
});
