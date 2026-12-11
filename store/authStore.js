/**
 * store/authStore.js — Authentication Zustand Store
 *
 * Manages authentication state for the current user session.
 *
 * State:
 *   user      — Supabase User object (null if unauthenticated)
 *   session   — Supabase Session object
 *   role      — 'senior' | 'caretaker' | null (set at role-selection screen)
 *   isLoading — true while auth operations are in-flight
 *   error     — last auth error message
 *
 * Actions:
 *   setRole(role)   — Store selected role globally (used by auth screens)
 *   setError(msg)   — Set error message
 *   clearError()    — Clear error message
 */

import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  // ── State ───────────────────────────────────────────────────
  user: null,
  profile: null,
  session: null,
  role: null,       // 'senior' | 'caretaker'
  isLoading: false,
  error: null,

  // ── Actions ─────────────────────────────────────────────────
  /**
   * Set the user's selected role.
   * Called immediately after role selection, before navigating to Login.
   * All downstream auth screens read this value from the store.
   */
  setRole: (role) => set({ role }),
  login: (user, session, profile) => set({ user, session,profile }),
  
  logout: () =>
  set({
    user: null,
    session: null,
    profile: null,
    role: null,
    error: null,
    isLoading: false,
  }),
  
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));
