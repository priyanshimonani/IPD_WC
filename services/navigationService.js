/**
 * services/navigationService.js – Turn-by-Turn Navigation Service (Placeholder)
 *
 * Handles route calculation, turn-by-turn instruction generation,
 * and BLE command dispatch for haptic/audio navigation cues on the ESP32.
 *
 * Future responsibilities:
 * - Calculate route between origin and destination (Google Directions API)
 * - Parse route steps into structured turn instructions
 * - Monitor user position along the route (progress tracking)
 * - Detect upcoming turns and trigger BLE commands (LEFT / RIGHT / STRAIGHT)
 * - Recalculate route on deviation (off-route detection)
 * - Dispatch ARRIVED command when destination is reached
 * - Support preset destinations (home, hospital, etc.)
 *
 * Usage:
 *   import { navigationService } from '@/services/navigationService';
 */

// import { bleService } from '@/hardware/ble/bleService';
// import { COMMANDS } from '@/hardware/ble/commandProtocol';
// import { gpsService } from './gpsService';

export const navigationService = {
  // TODO: calculateRoute(origin, destination) → Route
  // TODO: startNavigation(route, onUpdate)
  // TODO: stopNavigation()
  // TODO: getNextInstruction() → Instruction
  // TODO: checkProgress(currentPosition) → { isOffRoute, distanceToTurn }
  // TODO: sendBLECommand(command) → dispatches via bleService
  // TODO: navigateToPreset(presetId)
};
