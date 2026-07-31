/**
 * store/navigationStore.js – Navigation Zustand Store (Placeholder)
 *
 * Manages turn-by-turn navigation state.
 *
 * Future state shape:
 *   isNavigating       – true while navigation is active
 *   origin             – { latitude, longitude, address }
 *   destination        – { latitude, longitude, address }
 *   currentRoute       – parsed route object (steps, polyline, duration)
 *   currentStepIndex   – index into route.steps for current instruction
 *   currentInstruction – { text, command, distanceToTurn }
 *   isOffRoute         – true if user deviated from the route
 *   eta                – estimated arrival time (Date)
 *
 * Future actions:
 *   setDestination(destination)
 *   startNavigation(route)
 *   stopNavigation()
 *   advanceStep()
 *   setOffRoute(bool)
 *   setEta(date)
 */

import { create } from 'zustand';

export const useNavigationStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────
  isNavigating: false,
  origin: null,
  destination: null,
  currentRoute: null,
  currentStepIndex: 0,
  currentInstruction: null,
  isOffRoute: false,
  eta: null,

  // ── Actions (placeholder stubs) ───────────────────────────
  // TODO: implement setDestination
  // TODO: implement startNavigation
  // TODO: implement stopNavigation
  // TODO: implement advanceStep
  setIsNavigating: (value) => set({ isNavigating: value }),
  setDestination: (destination) => set({ destination }),
  reset: () =>
    set({
      isNavigating: false,
      origin: null,
      destination: null,
      currentRoute: null,
      currentStepIndex: 0,
      currentInstruction: null,
      isOffRoute: false,
      eta: null,
    }),
}));
