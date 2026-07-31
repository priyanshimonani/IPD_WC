/**
 * services/gpsService.js – GPS / Location Service (Placeholder)
 *
 * Handles device GPS operations for tracking and location awareness.
 *
 * Future responsibilities:
 * - Request foreground and background location permissions
 * - Start / stop real-time location tracking
 * - Get one-shot current position
 * - Subscribe to location updates with configurable accuracy/interval
 * - Compute distance between two coordinates (Haversine)
 * - Detect geofence entry/exit (safe zone logic)
 * - Forward live location to Supabase (for caretaker visibility)
 *
 * Usage:
 *   import { gpsService } from '@/services/gpsService';
 */

// import * as Location from 'expo-location'; // TODO: install expo-location

export const gpsService = {
  // TODO: requestPermissions()
  // TODO: getCurrentPosition() → { latitude, longitude, accuracy }
  // TODO: startTracking(callback, options)
  // TODO: stopTracking()
  // TODO: distanceBetween(coordA, coordB) → meters
  // TODO: isInsideSafeZone(position, zone) → boolean
};
