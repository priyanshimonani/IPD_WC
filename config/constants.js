/**
 * config/constants.js – Application-Wide Constants
 *
 * Defines global configuration values used across the app.
 * All magic numbers, feature flags, and tuning parameters live here.
 *
 * Sections:
 * - APP           – General app metadata
 * - BLE           – BLE scan and connection parameters
 * - SUPABASE      – Table/bucket names
 * - TIMEOUTS      – Standard timeout values (ms)
 * - STORAGE_KEYS  – AsyncStorage key names
 */

// ── App ───────────────────────────────────────────────────────
export const APP = {
  NAME: 'WearCare',
  VERSION: '1.0.0',
  ENV: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
};

// ── BLE ───────────────────────────────────────────────────────
export const BLE = {
  /** Duration (ms) for a single BLE scan pass */
  SCAN_DURATION_MS: 10_000,

  /** Target device name prefix for ESP32 identification */
  DEVICE_NAME_PREFIX: 'WearCare_',

  /** Max reconnect attempts before giving up */
  MAX_RECONNECT_ATTEMPTS: 5,

  /** Delay (ms) between reconnect attempts */
  RECONNECT_DELAY_MS: 2_000,
};

// ── Supabase Table Names ──────────────────────────────────────
export const TABLES = {
  USERS: 'users',
  DEVICES: 'devices',
  HEALTH_RECORDS: 'health_records',
};

// ── Timeouts ─────────────────────────────────────────────────
export const TIMEOUTS = {
  API_REQUEST_MS: 15_000,
  BLE_CONNECT_MS: 10_000,
};

// ── AsyncStorage Keys ─────────────────────────────────────────
export const STORAGE_KEYS = {
  LAST_CONNECTED_DEVICE: '@wearcare:last_device_id',
  USER_PREFERENCES: '@wearcare:preferences',
};
