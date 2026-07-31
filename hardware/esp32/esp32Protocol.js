/**
 * hardware/esp32/esp32Protocol.js – ESP32 Protocol Framing (Placeholder)
 *
 * Responsible for low-level protocol framing specific to the ESP32 firmware.
 * This sits below the application command layer (commandProtocol.js) and
 * handles packet structure, checksums, and data format parsing.
 *
 * Responsibilities (to be implemented):
 * - Define packet frame structure (header, payload, checksum, footer)
 * - Encode raw packets from application-layer payloads
 * - Decode incoming raw packets from ESP32 sensor readings
 * - Validate packet integrity (checksum verification)
 * - Parse sensor data payloads (accelerometer, heart rate, GPS)
 *
 * Communication stack:
 *   App Command (commandProtocol.js)
 *       ↓
 *   Packet Frame (esp32Protocol.js)   ← this file
 *       ↓
 *   BLE Write/Read (bleService.js)
 *       ↓
 *   ESP32 Firmware (GATT Server)
 *
 * TODO: Define actual packet format once ESP32 firmware spec is available.
 */

// ── Packet Frame Constants (Placeholder) ─────────────────────
export const FRAME = {
  /** Start-of-frame byte */
  SOF: 0xAA,

  /** End-of-frame byte */
  EOF: 0x55,

  /** Protocol version */
  VERSION: 0x01,
};

// ── Packet Types ──────────────────────────────────────────────
export const PACKET_TYPE = {
  COMMAND: 0x01,     // App → ESP32 command
  SENSOR_DATA: 0x02, // ESP32 → App sensor payload
  GPS_DATA: 0x03,    // ESP32 → App GPS payload
  ALERT: 0x04,       // ESP32 → App emergency alert
  ACK: 0x05,         // Acknowledgement
};

// ── ESP32 Protocol (Placeholder) ─────────────────────────────
export const esp32Protocol = {
  /**
   * TODO: Wrap an application payload into a full ESP32 packet frame.
   * @param {number} packetType – One of PACKET_TYPE.*
   * @param {Uint8Array} payload
   * @returns {Uint8Array} Framed packet
   */
  buildPacket: (packetType, payload) => {
    // TODO: [SOF][VERSION][TYPE][LENGTH][PAYLOAD][CHECKSUM][EOF]
    return new Uint8Array([]);
  },

  /**
   * TODO: Parse a raw incoming byte array into a structured packet object.
   * @param {Uint8Array} rawBytes
   * @returns {{ type: number, payload: Uint8Array, valid: boolean }}
   */
  parsePacket: (rawBytes) => {
    // TODO: validate SOF/EOF, verify checksum, extract payload
    return { type: null, payload: new Uint8Array([]), valid: false };
  },

  /**
   * TODO: Calculate checksum for a packet payload.
   * @param {Uint8Array} data
   * @returns {number}
   */
  checksum: (data) => {
    // TODO: implement (e.g., XOR or CRC-8)
    return 0x00;
  },
};
