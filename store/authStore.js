/**
 * store/authStore.js – Authentication Zustand Store (Placeholder)
 *
 * Manages authentication state for the current user session.
 *
 * Future state shape:
 *   user        – Supabase User object (null if unauthenticated)
 *   session     – Supabase Session object
 *   role        – 'senior' | 'caretaker' | null
 *   isLoading   – true while auth operations are in-flight
 *   error       – last auth error message
 *
 * Future actions:
 *   signIn(email, password)
 *   signUp(email, password, role)
 *   signOut()
 *   setSession(session)
 *   clearError()
 */

import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  // ── State ──────────────────────────────────────────────────
  user: null,
  session: null,
  role: null,         // 'senior' | 'caretaker'
  isLoading: false,
  error: null,

  // ── Actions (placeholder stubs) ───────────────────────────
  // TODO: implement signIn
  // TODO: implement signUp
  // TODO: implement signOut
  // TODO: implement setSession
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));
