import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-url-polyfill/auto';
import '@/utils/webAlert';

/**
 * Root layout for the WearCare app.
 * Wraps all route groups: (auth), (senior), (caretaker).
 * The initial route is determined by app/index.jsx.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
