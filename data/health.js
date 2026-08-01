/**
 * data/health.js — Senior Health Monitoring Mock Data
 *
 * Includes all vitals displayed to both senior and caregiver.
 * Future: replaced by real-time BLE/ESP32 + Supabase sync.
 */

export const MOCK_HEALTH_SUMMARY = {
  seniorId: 'senior_eleanor',
  statusText: 'Your heart rate and vitals are steady today.',
  overallStatus: 'normal',            // 'normal' | 'caution' | 'critical'

  heartRate: 72,                      // bpm
  heartRateStatus: 'normal',          // 'normal' | 'elevated' | 'low'
  heartRateTrend: [68, 70, 72, 71, 73, 72, 74], // last 7 readings

  spo2: 97,                           // % oxygen saturation
  spo2Status: 'normal',

  temperature: 36.6,                  // °C
  temperatureStatus: 'normal',

  bloodPressure: '120/80',
  bloodPressureStatus: 'normal',

  steps: 2450,
  stepGoal: 5000,

  batteryLevel: 84,                   // wearable battery %
  lastSync: '2 min ago',
  lastSyncTimestamp: '2025-07-31T08:00:00Z',
};
