/**
 * services/caregiverService.js — Caregiver Service Interface
 *
 * Stubs for future Supabase integration.
 * Future table: `caregivers`, `caregiver_senior_links`
 */

export async function fetchCaregiverProfile(caregiverId, client) {
  console.log('[caregiverService] fetchCaregiverProfile stub', caregiverId);
  return null;
}

export async function updateCaregiverProfile(caregiverId, updates, client) {
  console.log('[caregiverService] updateCaregiverProfile stub', caregiverId, updates);
}

export async function fetchLinkedSeniors(caregiverId, client) {
  console.log('[caregiverService] fetchLinkedSeniors stub', caregiverId);
  return [];
}

export async function updateNotificationPrefs(caregiverId, prefs, client) {
  console.log('[caregiverService] updateNotificationPrefs stub', caregiverId, prefs);
}
