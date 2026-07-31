/**
 * store/alertStore.js – Alert Zustand Store (Placeholder)
 *
 * Manages emergency alerts and notifications state.
 *
 * Future state shape:
 *   activeAlerts    – list of unacknowledged alerts
 *   alertHistory    – full historical alert list (paginated)
 *   hasNewAlert     – true when a new unread alert arrives (for badge)
 *   isLoading       – true while fetching from Supabase
 *
 * Alert shape:
 *   { id, type: 'sos'|'fall'|'safeZone', userId, location, timestamp, acknowledged }
 *
 * Future actions:
 *   addAlert(alert)
 *   acknowledgeAlert(alertId)
 *   setAlertHistory(alerts)
 *   clearActiveAlerts()
 *   setHasNewAlert(bool)
 */

import { create } from 'zustand';

export const useAlertStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────
  activeAlerts: [],
  alertHistory: [],
  hasNewAlert: false,
  isLoading: false,

  // ── Actions (placeholder stubs) ───────────────────────────
  addAlert: (alert) =>
    set((state) => ({
      activeAlerts: [alert, ...state.activeAlerts],
      hasNewAlert: true,
    })),
  acknowledgeAlert: (alertId) =>
    set((state) => ({
      activeAlerts: state.activeAlerts.filter((a) => a.id !== alertId),
    })),
  setAlertHistory: (alerts) => set({ alertHistory: alerts }),
  clearActiveAlerts: () => set({ activeAlerts: [], hasNewAlert: false }),
  setHasNewAlert: (value) => set({ hasNewAlert: value }),
  // TODO: implement real-time subscription integration
}));
