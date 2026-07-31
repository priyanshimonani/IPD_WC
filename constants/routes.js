/**
 * constants/routes.js — Reusable Route Name Constants
 */

export const ROUTES = {
  AUTH: {
    SPLASH: '/(auth)/splash',
    WELCOME: '/(auth)/welcome',
    ROLE_SELECTION: '/(auth)/role-selection',
    LOGIN: '/(auth)/login',
    REGISTER: '/(auth)/register',
    FORGOT_PASSWORD: '/(auth)/forgot-password',
  },
  SENIOR: {
    HOME: '/(senior)/home',
    JOURNEY: '/(senior)/journey',
    LOCATION: '/(senior)/location',
    DESTINATIONS: '/(senior)/destinations',
    PROFILE: '/(senior)/profile',
    SETTINGS: '/(senior)/settings',
    SOS: '/(senior)/sos',
  },
  CARETAKER: {
    DASHBOARD: '/(caretaker)/dashboard',
    ALERTS: '/(caretaker)/alerts',
    LOCATION: '/(caretaker)/location',
    LINKED_USERS: '/(caretaker)/linkedUsers',
    SAFE_ZONE: '/(caretaker)/safeZone',
    PROFILE: '/(caretaker)/profile',
  },
};
