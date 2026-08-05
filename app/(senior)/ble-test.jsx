/**
 * app/(senior)/ble-test.jsx
 *
 * ---------------------------------------------------------
 * BLE DEVELOPER TEST SCREEN
 * ---------------------------------------------------------
 *
 * PURPOSE
 * -------
 * Temporary developer utility used ONLY during ESP32
 * hardware integration.
 *
 * This screen allows manual Bluetooth Low Energy testing
 * without running navigation logic.
 *
 * Each button sends ONE command to the ESP32.
 *
 * Expected Commands
 * -----------------
 * L = Left vibration
 * R = Right vibration
 * S = Straight vibration
 * D = Destination reached
 * X = Stop navigation
 * E = Emergency / SOS
 *
 * This screen can safely be removed after hardware testing.
 * ---------------------------------------------------------
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  Pressable,
} from 'react-native';

import { Screen } from '@/components/layout';
import { Title, Body } from '@/components/typography';
import { Button } from '@/components/ui';

import { colors, spacing, radius } from '@/theme';

import { bleService } from '@/hardware/ble/bleService';

export default function BleTestScreen() {

  // ---------------------------------------------------------
  // Screen State
  // ---------------------------------------------------------

  const [devices, setDevices] = useState([]);

  const [connectedDevice, setConnectedDevice] = useState(null);

  const [status, setStatus] = useState("Disconnected");

  const [isScanning, setIsScanning] = useState(false);



  // ---------------------------------------------------------
  // Initialize BLE
  // ---------------------------------------------------------

  useEffect(() => {

    bleService.initialize();

    return () => {

      bleService.destroy();

    };

  }, []);




  // ---------------------------------------------------------
  // Scan nearby BLE devices
  // ---------------------------------------------------------
  //
  // Flow
  //
  // Request permissions
  // ↓
  // Start scan
  // ↓
  // Collect unique devices
  // ↓
  // Display them
  //
  // ---------------------------------------------------------

  const scanDevices = async () => {

    setDevices([]);

    const granted = await bleService.requestPermissions();

    if (!granted) {

      Alert.alert(
        "Permission Required",
        "Bluetooth permissions were denied."
      );

      return;
    }

    setIsScanning(true);

    const found = [];

    bleService.startScan((device) => {

      const exists = found.find(d => d.id === device.id);

      if (!exists) {

        found.push(device);

        setDevices([...found]);

      }

    });

    setTimeout(() => {

      setIsScanning(false);

    }, 10500);

  };



  // ---------------------------------------------------------
  // Connect to selected device
  // ---------------------------------------------------------
  //
  // User taps a discovered device.
  //
  // Connect
  // Discover services
  // Update status
  //
  // ---------------------------------------------------------

  const connectDevice = async (device) => {

    try {

      const connected = await bleService.connect(device.id);

      setConnectedDevice(connected);

      setStatus("Connected");

      Alert.alert(
        "Connected",
        connected.name || connected.id
      );

    }

    catch (err) {

      console.log(err);

      Alert.alert(
        "Connection Failed",
        err.message
      );

    }

  };



  // ---------------------------------------------------------
  // Send command to ESP32
  // ---------------------------------------------------------
  //
  // Commands
  //
  // L Left
  // R Right
  // S Straight
  // D Arrived
  // X Stop
  // E SOS
  //
  // ---------------------------------------------------------

  const sendCommand = async (command) => {

    try {

      await bleService.sendCommand(command);

      console.log("BLE Command:", command);

      Alert.alert(
        "Command Sent",
        command
      );

    }

    catch (err) {

      console.log(err);

      Alert.alert(
        "BLE Error",
        err.message
      );

    }

  };



  // ---------------------------------------------------------
  // Disconnect
  // ---------------------------------------------------------

  const disconnect = async () => {

    try {

      await bleService.disconnect();

      setConnectedDevice(null);

      setStatus("Disconnected");

      Alert.alert(
        "Disconnected"
      );

    }

    catch (err) {

      Alert.alert(
        "Error",
        err.message
      );

    }

  };



  return (

    <Screen style={styles.screen}>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        <Title style={styles.title}>
          BLE Developer Testing
        </Title>

        <Body style={styles.subtitle}>
          Temporary screen for testing ESP32 BLE communication.
        </Body>

        <View style={styles.statusCard}>

          <Body>
            Status
          </Body>

          <Title style={styles.statusText}>
            {status}
          </Title>

          {connectedDevice && (

            <Body>

              Connected Device:

              {"\n"}

              {connectedDevice.name || connectedDevice.id}

            </Body>

          )}

        </View>

        <Button
          label={isScanning ? "Scanning..." : "Scan Devices"}
          loading={isScanning}
          onPress={scanDevices}
        />

        <View style={{ height: spacing.lg }} />

        <Body style={styles.sectionTitle}>
          Nearby Devices
        </Body>

        {

          devices.length === 0 && (

            <Body style={styles.emptyText}>
              No devices discovered yet.
            </Body>

          )

        }

        {

          devices.map(device => (

            <Pressable

              key={device.id}

              style={styles.deviceCard}

              onPress={() => connectDevice(device)}

            >

              <Title style={styles.deviceName}>

                {device.name || "Unnamed Device"}

              </Title>

              <Body>

                {device.id}

              </Body>

              <Body style={styles.tapText}>

                Tap to Connect

              </Body>

            </Pressable>

          ))

        }

        {/* ---------- PART 2 CONTINUES HERE ---------- */}
                {/* ------------------------------------------------ */}
        {/* Command Buttons                                 */}
        {/* ------------------------------------------------ */}

        {connectedDevice && (
          <>
            <View style={styles.commandSection}>
              <Title style={styles.commandTitle}>
                ESP32 Commands
              </Title>

              <Body style={styles.commandSubtitle}>
                Each button sends one BLE character.
              </Body>

              <View style={styles.spacer} />

              {/* LEFT */}
              <Button
                label="⬅ LEFT (L)"
                onPress={() => sendCommand("L")}
              />

              <View style={styles.spacer} />

              {/* RIGHT */}
              <Button
                label="➡ RIGHT (R)"
                onPress={() => sendCommand("R")}
              />

              <View style={styles.spacer} />

              {/* STRAIGHT */}
              <Button
                label="⬆ STRAIGHT (S)"
                onPress={() => sendCommand("S")}
              />

              <View style={styles.spacer} />

              {/* ARRIVED */}
              <Button
                label="✅ ARRIVED (D)"
                variant="secondary"
                onPress={() => sendCommand("D")}
              />

              <View style={styles.spacer} />

              {/* STOP */}
              <Button
                label="🛑 STOP (X)"
                variant="outline"
                onPress={() => sendCommand("X")}
              />

              <View style={styles.spacer} />

              {/* SOS */}
              <Button
                label="🚨 SOS (E)"
                variant="ghost"
                onPress={() => sendCommand("E")}
              />
            </View>

            <View style={styles.largeSpacer} />

            <Button
              label="Disconnect"
              variant="outline"
              onPress={disconnect}
            />
          </>
        )}

        <View style={{ height: 80 }} />

      </ScrollView>

    </Screen>

  );

}

const styles = StyleSheet.create({

  screen: {
    backgroundColor: colors.background,
  },

  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 100,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: spacing.xs,
  },

  subtitle: {
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },

  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },

  statusText: {
    marginVertical: spacing.sm,
  },

  sectionTitle: {
    fontWeight: "700",
    marginBottom: spacing.md,
  },

  emptyText: {
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },

  deviceCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.divider,
  },

  deviceName: {
    fontSize: 18,
    marginBottom: spacing.xs,
  },

  tapText: {
    marginTop: spacing.sm,
    color: colors.primaryBlue,
    fontWeight: "700",
  },

  commandSection: {
    marginTop: spacing.xl,
  },

  commandTitle: {
    marginBottom: spacing.xs,
  },

  commandSubtitle: {
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },

  spacer: {
    height: spacing.md,
  },

  largeSpacer: {
    height: spacing.xl,
  },

});