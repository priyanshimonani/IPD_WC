/**
 * services/alertService.js – Alert & Emergency Service (Placeholder)
 *
 * Handles SOS alerts, fall detection triggers, and safe zone breach events.
 * Coordinates alert creation, storage in Supabase, and caretaker notification.
 *
 * Future responsibilities:
 * - Create and persist SOS alerts to Supabase
 * - Create fall detection alerts from ESP32 accelerometer events
 * - Create safe zone breach alerts from geofence monitoring
 * - Retrieve alert history for caretaker dashboard
 * - Mark alerts as acknowledged / resolved
 * - Trigger push notifications for caretakers on new alerts
 * - Subscribe to real-time alert updates (Supabase Realtime)
 *
 * Usage:
 *   import { alertService } from '@/services/alertService';
 */

// import { supabase } from '@/supabase/client';
// import { notificationService } from './notificationService';

export const alertService = {
  // TODO: createSOSAlert(userId, location) → Alert
  // TODO: createFallAlert(userId, location, sensorData) → Alert
  // TODO: createSafeZoneBreachAlert(userId, location, zoneId) → Alert
  // TODO: getAlertHistory(userId, filters) → Alert[]
  // TODO: acknowledgeAlert(alertId) → void
  // TODO: subscribeToAlerts(caretakerId, callback)
  // TODO: unsubscribeFromAlerts()
};
