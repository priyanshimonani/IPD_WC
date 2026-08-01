/**
 * store/alertStore.js — WearCare Alert Zustand Store
 *
 * Full mock data with acknowledge / resolve / dismiss actions.
 * Future: replace with Supabase Realtime subscription.
 */

import { create } from 'zustand';
import { MOCK_ALERTS } from '@/data';

export const useAlertStore = create((set, get) => ({
  // ── State ──────────────────────────────────────────────────
  alerts: MOCK_ALERTS,
  hasNewAlert: MOCK_ALERTS.some((a) => !a.isResolved),
  isLoading: false,

  // ── Computed ───────────────────────────────────────────────
  getActiveAlerts: () => get().alerts.filter((a) => !a.isResolved),
  getResolvedAlerts: () => get().alerts.filter((a) => a.isResolved),
  getCriticalAlerts: () =>
    get().alerts.filter((a) => !a.isResolved && a.priority === 'critical'),

  // ── Actions ────────────────────────────────────────────────
  /** Add a new incoming alert (future: called from Supabase Realtime) */
  addAlert: (alert) =>
    set((s) => ({
      alerts: [alert, ...s.alerts],
      hasNewAlert: true,
    })),

  /** Resolve an alert — marks it handled */
  resolveAlert: (alertId) => {
    const { caregiver } = get();
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === alertId
          ? {
              ...a,
              isResolved: true,
              resolvedAt: new Date().toISOString(),
              resolvedBy: 'caregiver_sarah',
            }
          : a
      ),
    }));
    // TODO: await alertService.resolveAlert(alertId, caregiverId);
  },

  /** Dismiss an alert without resolving */
  dismissAlert: (alertId) => {
    set((s) => ({
      alerts: s.alerts.filter((a) => a.id !== alertId),
    }));
    // TODO: await alertService.dismissAlert(alertId);
  },

  clearHasNewAlert: () => set({ hasNewAlert: false }),

  setAlerts: (alerts) =>
    set({
      alerts,
      hasNewAlert: alerts.some((a) => !a.isResolved),
    }),
}));
