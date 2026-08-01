/**
 * store/medicationStore.js — WearCare Medication Zustand Store
 *
 * Source of truth for all medications.
 * Caregiver: full CRUD + pause/resume.
 * Senior: read + mark taken only.
 *
 * Future: every mutating action calls medicationService.* then syncs via Supabase.
 */

import { create } from 'zustand';
import { MOCK_MEDICATIONS } from '@/data';

export const useMedicationStore = create((set, get) => ({
  // ── State ──────────────────────────────────────────────────
  medications: MOCK_MEDICATIONS,
  isLoading: false,

  // ── Helpers ────────────────────────────────────────────────
  /** Active medications only (not paused or completed) */
  getActiveMedications: () =>
    get().medications.filter((m) => m.status === 'active'),

  /** Medications due at a specific time slot */
  getMedicationsDueAt: (timeSlot) =>
    get()
      .medications.filter(
        (m) => m.status === 'active' && m.times.includes(timeSlot)
      ),

  /** Today's upcoming (not yet taken) medications */
  getPendingToday: () =>
    get().medications.filter((m) => {
      if (m.status !== 'active') return false;
      return m.times.some((t) => !m.takenToday[t]);
    }),

  // ── Caregiver Actions: CRUD ─────────────────────────────────
  addMedication: (med) => {
    const newMed = {
      ...med,
      id: `med_${Date.now()}`,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      takenToday: med.times.reduce((acc, t) => ({ ...acc, [t]: false }), {}),
    };
    set((s) => ({ medications: [...s.medications, newMed] }));
    // TODO: await medicationService.addMedication(newMed);
  },

  updateMedication: (id, updates) => {
    set((s) => ({
      medications: s.medications.map((m) =>
        m.id === id
          ? { ...m, ...updates, updatedAt: new Date().toISOString() }
          : m
      ),
    }));
    // TODO: await medicationService.updateMedication(id, updates);
  },

  deleteMedication: (id) => {
    set((s) => ({ medications: s.medications.filter((m) => m.id !== id) }));
    // TODO: await medicationService.deleteMedication(id);
  },

  duplicateMedication: (id) => {
    const original = get().medications.find((m) => m.id === id);
    if (!original) return;
    const copy = {
      ...original,
      id: `med_${Date.now()}`,
      name: `${original.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      takenToday: original.times.reduce((acc, t) => ({ ...acc, [t]: false }), {}),
    };
    set((s) => ({ medications: [...s.medications, copy] }));
  },

  setMedicationStatus: (id, status) => {
    set((s) => ({
      medications: s.medications.map((m) =>
        m.id === id ? { ...m, status, updatedAt: new Date().toISOString() } : m
      ),
    }));
    // TODO: await medicationService.setMedicationStatus(id, status);
  },

  // ── Senior Action: Mark Taken ───────────────────────────────
  markDoseTaken: (medicationId, timeSlot) => {
    set((s) => ({
      medications: s.medications.map((m) =>
        m.id === medicationId
          ? {
              ...m,
              takenToday: { ...m.takenToday, [timeSlot]: true },
              updatedAt: new Date().toISOString(),
            }
          : m
      ),
    }));
    // TODO: await medicationService.markDoseTaken(medicationId, timeSlot);
  },

  /** Reset takenToday for all medications (called at midnight) */
  resetDailyTaken: () => {
    set((s) => ({
      medications: s.medications.map((m) => ({
        ...m,
        takenToday: m.times.reduce((acc, t) => ({ ...acc, [t]: false }), {}),
      })),
    }));
  },
}));
