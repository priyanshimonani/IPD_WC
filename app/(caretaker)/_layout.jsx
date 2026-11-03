/**
 * app/(caretaker)/_layout.jsx
 *
 * Caretaker Command Center layout.
 * Tab-based navigation with CaretakerBottomNavigation.
 * Modal stack routes (medication, editMedication) can be pushed on top.
 */

import { Tabs } from 'expo-router';
import CaretakerBottomNavigation from '@/components/caretaker/Shared/BottomNavigation';

export default function CaretakerLayout() {
  return (
    <Tabs
      tabBar={(props) => <CaretakerBottomNavigation {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'shift',
      }}
    >
      <Tabs.Screen
        name="sos-incident"
        options={{ href: null, title: 'SOS Incident' }}
      />
    </Tabs>
  );
}
