/**
 * hardware/ble/commandProtocol.js – Application Command Protocol (Placeholder)
 *
 * Responsible for encoding outgoing commands sent from the WearCare app
 * to the ESP32 device over BLE.
 *
 * This module operates at the application layer — it takes high-level
 * commands (e.g., TURN_LEFT) and encodes them as byte payloads ready
 * to be written to the COMMAND_WRITE characteristic.
 *
 * For UUIDs and low-level BLE identifiers, see bleConstants.js.
 * For ESP32-specific protocol framing, see hardware/esp32/esp32Protocol.js.
 *
 * Supported Commands (to be implemented):
 *   LEFT      – Instruct the user to turn left
 *   RIGHT     – Instruct the user to turn right
 *   STRAIGHT  – Instruct the user to continue straight
 *   ARRIVED   – Notify the user they have reached the destination
 *   SOS       – Trigger an emergency alert
 *
 * TODO: Implement encoding/decoding when firmware protocol is finalized.
 */

// ── Command Identifiers ───────────────────────────────────────
export const COMMANDS = {
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
  STRAIGHT: 'STRAIGHT',
  ARRIVED: 'ARRIVED',
  SOS: 'SOS',
};

// ── Command Encoder (Placeholder) ─────────────────────────────
export const CommandProtocol = {
  /**
   * TODO: Encode a command into a byte array for BLE transmission.
   * @param {string} command – One of COMMANDS.*
   * @returns {Uint8Array} Encoded byte payload
   */
  encode: (command) => {
    // TODO: implement encoding (e.g., simple ASCII or binary protocol)
    return new Uint8Array([]);
  },

  /**
   * TODO: Decode a raw byte payload received from the ESP32.
   * @param {Uint8Array} rawBytes
   * @returns {object} Parsed command or data object
   */
  decode: (rawBytes) => {
    // TODO: implement
    return {};
  },

  /**
   * TODO: Validate that a command string is a known command.
   * @param {string} command
   * @returns {boolean}
   */
  isValidCommand: (command) => {
    return Object.values(COMMANDS).includes(command);
  },
};
