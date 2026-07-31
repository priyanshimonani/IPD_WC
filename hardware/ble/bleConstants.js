/**
 * hardware/ble/bleConstants.js – BLE UUIDs & Identifiers (Placeholder)
 *
 * Central registry for all Bluetooth Low Energy service UUIDs,
 * characteristic UUIDs, and descriptor UUIDs used by the ESP32 wearable.
 *
 * These values must match the GATT server configuration on the ESP32 firmware.
 * Replace placeholder strings with actual UUIDs once firmware is finalized.
 *
 * UUID format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (128-bit)
 *
 * TODO: Obtain actual UUIDs from ESP32 firmware team / GATT definition doc.
 */

// ── Primary Service ───────────────────────────────────────────
export const SERVICES = {
  /** Main WearCare GATT service */
  WEARCARE_PRIMARY: 'XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX',
};

// ── Characteristics ───────────────────────────────────────────
export const CHARACTERISTICS = {
  /** Sensor data stream (notify) – accelerometer, heart rate, etc. */
  SENSOR_DATA: 'XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX',

  /** Command write (write-without-response) – outgoing commands to ESP32 */
  COMMAND_WRITE: 'XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX',

  /** Status read (read) – device status / battery level */
  DEVICE_STATUS: 'XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX',

  /** GPS data (notify) – location payload from ESP32 GPS module */
  GPS_DATA: 'XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX',

  /** Alert trigger (notify) – SOS or fall detection alert from device */
  ALERT_NOTIFY: 'XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX',
};

// ── Device Identification ─────────────────────────────────────
export const DEVICE = {
  /** BLE advertisement name prefix used to identify WearCare devices */
  NAME_PREFIX: 'WearCare_',

  /** Manufacturer ID (if using manufacturer-specific advertisement data) */
  MANUFACTURER_ID: 0x0000, // TODO: assign actual manufacturer ID
};

// ── Scan Configuration ────────────────────────────────────────
export const SCAN = {
  /** Duration (ms) for a single BLE scan pass before stopping */
  DURATION_MS: 10_000,

  /** Whether to allow duplicate advertisement reports during scan */
  ALLOW_DUPLICATES: false,
};
