/**
 * app/(caretaker)/safeZone.jsx
 *
 * Safe zones are now managed from app/(caretaker)/location.jsx.
 * This file is kept as a redirect-compatible route for backward compatibility.
 */

import { Redirect } from 'expo-router';

export default function SafeZoneScreen() {
  return <Redirect href="/(caretaker)/location" />;
}
