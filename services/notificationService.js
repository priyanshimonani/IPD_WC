/**
 * services/notificationService.js – Push Notification Service (Placeholder)
 *
 * Manages push notification registration, dispatch, and handling
 * for caretaker alerts and system notifications.
 *
 * Future responsibilities:
 * - Register device for push notifications (Expo Notifications / FCM / APNs)
 * - Store push token in Supabase linked to the user account
 * - Send local notifications (immediate, on-device)
 * - Schedule local notifications (reminders)
 * - Handle notification tap events and deep-link to relevant screen
 * - Manage notification permissions (request, check status)
 * - Send remote push notifications via Supabase Edge Functions / FCM
 *
 * Usage:
 *   import { notificationService } from '@/services/notificationService';
 */

// import * as Notifications from 'expo-notifications'; // TODO: install expo-notifications
// import { supabase } from '@/supabase/client';

export const notificationService = {
  // TODO: requestPermissions() → boolean
  // TODO: registerForPushNotifications() → pushToken
  // TODO: savePushToken(userId, token)
  // TODO: sendLocalNotification(title, body, data)
  // TODO: scheduleLocalNotification(title, body, trigger)
  // TODO: handleNotificationResponse(response) → deep-link logic
  // TODO: setNotificationHandler()
};
