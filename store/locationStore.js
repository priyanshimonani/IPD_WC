/**
 * store/locationStore.js – Location Zustand Store (Placeholder)
 *
 * Manages the user's real-time GPS location state.
 *
 * Future state shape:
 *   currentPosition  – { latitude, longitude, accuracy, timestamp }
 *   isTracking       – true while GPS updates are active
 *   lastKnownPosition – last valid position (survives tracking stop)
 *   permissionStatus  – 'undetermined' | 'granted' | 'denied'
 *   locationHistory  – array of recent positions (for trail display)
 *
 * Future actions:
 *   setCurrentPosition(position)
 *   setIsTracking(bool)
 *   setPermissionStatus(status)
 *   appendLocationHistory(position)
 *   clearLocationHistory()
 */

import { create } from 'zustand';

export const useLocationStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────
  currentPosition: null,
  isTracking: false,
  lastKnownPosition: null,
  permissionStatus: 'undetermined',
  locationHistory: [],

  // ── Actions (placeholder stubs) ───────────────────────────
  setCurrentPosition: (position) =>
    set({ currentPosition: position, lastKnownPosition: position }),
  setIsTracking: (value) => set({ isTracking: value }),
  setPermissionStatus: (status) => set({ permissionStatus: status }),
  // TODO: implement appendLocationHistory with max-length cap
  // TODO: implement clearLocationHistory
}));
