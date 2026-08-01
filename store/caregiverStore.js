/**
 * store/caregiverStore.js — Caregiver Profile & Linked Seniors Zustand Store
 *
 * Source of truth for caregiver profile and all linked seniors.
 * Future: synced from Supabase caregivers + caregiver_senior_links tables.
 */

import { create } from 'zustand';
import {
  MOCK_CAREGIVER,
  MOCK_LINKED_SENIORS,
  MOCK_SAFE_ZONES,
} from '@/data';

export const useCaregiverStore = create((set, get) => ({
  // ── State ──────────────────────────────────────────────────
  caregiver: MOCK_CAREGIVER,
  linkedSeniors: MOCK_LINKED_SENIORS,
  safeZones: MOCK_SAFE_ZONES,
  isLoading: false,

  // ── Caregiver Profile ──────────────────────────────────────
  updateCaregiverProfile: (updates) => {
    set((s) => ({ caregiver: { ...s.caregiver, ...updates } }));
    // TODO: await caregiverService.updateCaregiverProfile(get().caregiver.id, updates);
  },

  updateNotificationPrefs: (prefs) => {
    set((s) => ({ caregiver: { ...s.caregiver, ...prefs } }));
    // TODO: await caregiverService.updateNotificationPrefs(get().caregiver.id, prefs);
  },

  // ── Linked Seniors ──────────────────────────────────────────
  /** Update a senior's live status (future: called from BLE/Supabase subscription) */
  updateSeniorStatus: (seniorId, status) => {
    set((s) => ({
      linkedSeniors: s.linkedSeniors.map((sr) =>
        sr.id === seniorId ? { ...sr, ...status } : sr
      ),
    }));
  },

  // ── Safe Zones ──────────────────────────────────────────────
  addSafeZone: (zone) => {
    const newZone = {
      ...zone,
      id: `zone_${Date.now()}`,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ safeZones: [...s.safeZones, newZone] }));
    // TODO: await journeyService.createSafeZone(newZone);
  },

  updateSafeZone: (id, updates) => {
    set((s) => ({
      safeZones: s.safeZones.map((z) =>
        z.id === id ? { ...z, ...updates } : z
      ),
    }));
    // TODO: await journeyService.updateSafeZone(id, updates);
  },

  deleteSafeZone: (id) => {
    set((s) => ({
      safeZones: s.safeZones.filter((z) => z.id !== id),
    }));
    // TODO: await journeyService.deleteSafeZone(id);
  },
}));
