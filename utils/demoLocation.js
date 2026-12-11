/**
 * utils/demoLocation.js — where the maps are centred.
 *
 * The mock data (homes, clinics, safe zones) was written around one home point.
 * Set EXPO_PUBLIC_DEMO_LAT / EXPO_PUBLIC_DEMO_LNG in .env to move "home" anywhere;
 * every mock place is shifted by the same amount so the layout around it stays the same.
 * Replace with expo-location when live GPS is added.
 */

const MOCK_HOME = { latitude: 37.7749, longitude: -122.4194 };

const envLat = parseFloat(process.env.EXPO_PUBLIC_DEMO_LAT);
const envLng = parseFloat(process.env.EXPO_PUBLIC_DEMO_LNG);

export const DEMO_HOME =
  Number.isFinite(envLat) && Number.isFinite(envLng)
    ? { latitude: envLat, longitude: envLng }
    : MOCK_HOME;

/** Move a mock-data point so it sits the same distance from DEMO_HOME. */
export function toDemoPoint(point) {
  if (!point || !Number.isFinite(point.latitude) || !Number.isFinite(point.longitude)) {
    return DEMO_HOME;
  }
  return {
    latitude: point.latitude - MOCK_HOME.latitude + DEMO_HOME.latitude,
    longitude: point.longitude - MOCK_HOME.longitude + DEMO_HOME.longitude,
  };
}
