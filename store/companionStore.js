/**
 * store/companionStore.js — WearCare Companion State Engine
 *
 * Drives the daily companion experience for the senior user:
 * - NextStepCard State Engine (advances step-by-step as actions are completed)
 * - Today's Progress tracker
 * - Active Guidance Mode (Journey / Navigation)
 * - Saved Destinations management
 * - Safe Zone & Caregiver visibility state
 */

import { create } from 'zustand';
import {
  MOCK_SENIOR,
  MOCK_CAREGIVER,
  MOCK_SAFE_ZONE,
  MOCK_DESTINATIONS,
  MOCK_JOURNEY_STEPS,
  MOCK_PROGRESS_ITEMS,
} from '@/data';

export const useCompanionStore = create((set, get) => ({
  // ── Senior & Caregiver Info ─────────────────────────────────
  senior: MOCK_SENIOR,
  caregiver: MOCK_CAREGIVER,
  safeZone: MOCK_SAFE_ZONE,

  // ── NextStepCard State Engine ───────────────────────────────
  currentStepIndex: 0,
  steps: MOCK_JOURNEY_STEPS,
  progressItems: MOCK_PROGRESS_ITEMS,

  // ── Active Guidance (Journey Mode) ──────────────────────────
  isGuidanceActive: false,
  activeDestination: null,
  currentDirection: 'R',         // 'L' | 'R' | 'S' | 'D'
  directionText: 'Turn Right',
  distanceToTurn: '50 meters',
  eta: '12 min',
  remainingDistance: '0.8 km',

  // ── Saved Destinations ──────────────────────────────────────
  destinations: MOCK_DESTINATIONS,

  // ── Actions: State Engine ───────────────────────────────────
  /**
   * Advance the NextStepCard to the next logical state.
   * Automatically checks off the corresponding progress item.
   */
  advanceNextStep: () => {
    const { currentStepIndex, steps, progressItems } = get();
    if (currentStepIndex >= steps.length - 1) {
      return; // Already at complete state
    }

    const currentStep = steps[currentStepIndex];
    const nextIndex = currentStepIndex + 1;

    // Update progress items
    const updatedProgress = progressItems.map((item) =>
      item.id === currentStep.progressKey
        ? { ...item, completed: true }
        : item
    );

    set({
      currentStepIndex: nextIndex,
      progressItems: updatedProgress,
    });
  },

  /**
   * Reset the daily journey back to step 0 (useful for demo/testing).
   */
  resetDay: () =>
    set({
      currentStepIndex: 0,
      progressItems: MOCK_PROGRESS_ITEMS.map((i) => ({ ...i, completed: false })),
      isGuidanceActive: false,
      activeDestination: null,
    }),

  // ── Actions: Active Guidance (Journey) ──────────────────────
  /**
   * Starts active guidance mode toward a destination.
   * Switches the Journey screen from planning mode to active guidance.
   */
  startGuidance: (destination) => {
    set({
      isGuidanceActive: true,
      activeDestination: destination,
      currentDirection: 'R',
      directionText: 'Turn Right',
      distanceToTurn: '50 meters',
      eta: destination?.eta || '12 min',
      remainingDistance: destination?.distance || '0.8 km',
    });
  },

  /**
   * Updates the directional command (consumes L / R / S / D from ESP32/navigation service).
   */
  setDirectionCommand: (command, distanceText, instructionText) => {
    const textMap = {
      L: 'Turn Left',
      R: 'Turn Right',
      S: 'Continue Straight',
      D: 'Destination Reached',
    };

    set({
      currentDirection: command,
      directionText: instructionText || textMap[command] || 'Continue',
      distanceToTurn: distanceText || '0 meters',
    });
  },

  /**
   * End active guidance journey.
   */
  stopGuidance: () =>
    set({
      isGuidanceActive: false,
      activeDestination: null,
    }),

  // ── Actions: Saved Destinations ─────────────────────────────
  addDestination: (newPlace) =>
    set((state) => ({
      destinations: [...state.destinations, { ...newPlace, id: `dest_${Date.now()}` }],
    })),

  removeDestination: (id) =>
    set((state) => ({
      destinations: state.destinations.filter((d) => d.id !== id),
    })),

  updateDestination: (id, updatedPlace) =>
    set((state) => ({
      destinations: state.destinations.map((d) =>
        d.id === id ? { ...d, ...updatedPlace } : d
      ),
    })),
}));
