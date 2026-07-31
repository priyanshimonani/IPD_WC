/**
 * constants/ble.js — Reusable BLE UUID Placeholders and Status Strings
 *
 * Prepared for future ESP32 Companion Watch hardware integration.
 * Do not implement BLE logic here; constants only.
 */

export const BLE_UUIDS = {
  SERVICE: '0000ffe0-0000-1000-8000-00805f9b34fb',
  CHARACTERISTIC_TX: '0000ffe1-0000-1000-8000-00805f9b34fb',
  CHARACTERISTIC_RX: '0000ffe2-0000-1000-8000-00805f9b34fb',
};

export const BLE_STATUS = {
  DISCONNECTED: 'disconnected',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  SYNCING: 'syncing',
  ERROR: 'error',
};

export const BLE_TIMEOUTS = {
  SCAN_MS: 10000,
  CONNECT_MS: 15000,
  SYNC_INTERVAL_MS: 30000,
};
