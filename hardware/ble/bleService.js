/**
 * hardware/ble/bleService.js
 *
 * Temporary BLE implementation for ESP32 testing.
 * Supports:
 * - Initialize BLE manager
 * - Request Android permissions
 * - Scan for nearby devices
 * - Connect to ESP32
 * - Disconnect
 * - Send simple commands (L, R, S, D, E...)
 */

import { BleManager } from 'react-native-ble-plx';
import { PermissionsAndroid, Platform } from 'react-native';
import { Buffer } from 'buffer';

import {
  SERVICES,
  CHARACTERISTICS,
  DEVICE,
  SCAN,
} from './bleConstants';

let manager = null;
let connectedDevice = null;

export const bleService = {
  /**
   * Initialize BLE manager
   */
  initialize() {
    // The BLE native module does not exist in the web build; creating it there crashes the app.
    if (Platform.OS === 'web') return;
    if (!manager) {
      manager = new BleManager();
    }
  },

  /**
   * Request Bluetooth permissions (Android)
   */
  async requestPermissions() {
    if (Platform.OS !== 'android') return true;

    const permissions = [
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    ];

    if (Platform.Version >= 31) {
      permissions.push(
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT
      );
    }

    const result = await PermissionsAndroid.requestMultiple(permissions);

    return Object.values(result).every(
      value => value === PermissionsAndroid.RESULTS.GRANTED
    );
  },

  /**
   * Scan for BLE devices
   */
  startScan(onDeviceFound) {
    if (!manager) this.initialize();

    manager.stopDeviceScan();

    manager.startDeviceScan(null, null, (error, device) => {
      if (error) {
        console.log('BLE Scan Error:', error);
        return;
      }

      if (!device) return;

      console.log('Found:', device.name, device.id);

      // Show all devices for now
      onDeviceFound(device);
    });

    setTimeout(() => {
      manager.stopDeviceScan();
    }, SCAN.DURATION_MS);
  },

  /**
   * Stop scanning
   */
  stopScan() {
    manager?.stopDeviceScan();
  },

  /**
   * Connect to selected device
   */
  async connect(deviceId) {
    if (!manager) this.initialize();

    try {
      connectedDevice = await manager.connectToDevice(deviceId);

      await connectedDevice.discoverAllServicesAndCharacteristics();

      console.log('Connected:', connectedDevice.name);

      return connectedDevice;
    } catch (err) {
      console.log(err);

      throw err;
    }
  },

  /**
   * Disconnect
   */
  async disconnect() {
    if (!connectedDevice) return;

    try {
      await connectedDevice.cancelConnection();
    } finally {
      connectedDevice = null;
    }
  },

  /**
   * Send command to ESP32
   *
   * Example:
   * sendCommand("L")
   * sendCommand("R")
   * sendCommand("S")
   */
  async sendCommand(command) {
    if (!connectedDevice) {
      throw new Error('No BLE device connected.');
    }

    const base64 = Buffer.from(command).toString('base64');

    await connectedDevice.writeCharacteristicWithResponseForService(
      SERVICES.WEARCARE_PRIMARY,
      CHARACTERISTICS.COMMAND_WRITE,
      base64
    );

    console.log('Sent BLE command:', command);
  },

  /**
   * Get connected device
   */
  getConnectedDevice() {
    return connectedDevice;
  },

  /**
   * Check connection
   */
  isConnected() {
    return connectedDevice !== null;
  },

  /**
   * Destroy manager
   */
  destroy() {
    manager?.destroy();

    manager = null;
    connectedDevice = null;
  },
};