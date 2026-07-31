/**
 * store/index.js – Zustand Store Barrel Export
 *
 * Central export point for all WearCare Zustand state slices.
 *
 * Usage:
 *   import { useAuthStore } from '@/store/authStore';
 *   // or use the barrel:
 *   import { useAuthStore } from '@/store';
 */

export { useAuthStore } from './authStore';
export { useCompanionStore } from './companionStore';
export { useNavigationStore } from './navigationStore';
export { useLocationStore } from './locationStore';
export { useDeviceStore } from './deviceStore';
export { useAlertStore } from './alertStore';
