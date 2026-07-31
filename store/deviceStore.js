/**
 * store/deviceStore.js – BLE Device Zustand Store (Placeholder)
 *
 * Manages the state of the paired ESP32 wearable device.
 *
 * Future state shape:
 *   connectedDevice    – react-native-ble-plx Device object (null if disconnected)
 *   connectionStatus   – 'disconnected' | 'scanning' | 'connecting' | 'connected'
 *   scannedDevices     – list of discovered BLE devices during scan
 *   batteryLevel       – device battery percentage (0–100 | null)
 *   lastSyncAt         – timestamp of last successful data sync
 *   sensorData         – latest sensor reading from ESP32
 *   isBluetoothEnabled – whether the device Bluetooth radio is on
 *
 * Future actions:
 *   setConnectedDevice(device)
 *   setConnectionStatus(status)
 *   addScannedDevice(device)
 *   clearScannedDevices()
 *   setBatteryLevel(level)
 *   setSensorData(data)
 *   setBluetoothEnabled(bool)
 */

import { create } from 'zustand';

export const useDeviceStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────
  connectedDevice: null,
  connectionStatus: 'disconnected', // 'disconnected' | 'scanning' | 'connecting' | 'connected'
  scannedDevices: [],
  batteryLevel: null,
  lastSyncAt: null,
  sensorData: null,
  isBluetoothEnabled: false,

  // ── Actions (placeholder stubs) ───────────────────────────
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setConnectedDevice: (device) => set({ connectedDevice: device }),
  setBluetoothEnabled: (value) => set({ isBluetoothEnabled: value }),
  setSensorData: (data) => set({ sensorData: data, lastSyncAt: new Date() }),
  addScannedDevice: (device) =>
    set((state) => ({ scannedDevices: [...state.scannedDevices, device] })),
  clearScannedDevices: () => set({ scannedDevices: [] }),
  // TODO: persist connectedDevice.id to AsyncStorage for auto-reconnect
}));
