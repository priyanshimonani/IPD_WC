/**
 * services/journeyService.js — Journey & Safe Zone Service Interface
 *
 * Stubs for future Supabase integration.
 * Future tables: `safe_zones`, `journeys`, `destinations`
 */

export async function fetchSafeZones(seniorId, client) {
  console.log('[journeyService] fetchSafeZones stub', seniorId);
  return [];
}

export async function createSafeZone(zone, client) {
  console.log('[journeyService] createSafeZone stub', zone);
  return zone;
}

export async function updateSafeZone(id, updates, client) {
  console.log('[journeyService] updateSafeZone stub', id, updates);
}

export async function deleteSafeZone(id, client) {
  console.log('[journeyService] deleteSafeZone stub', id);
}

export async function fetchJourneyHistory(seniorId, client) {
  console.log('[journeyService] fetchJourneyHistory stub', seniorId);
  return [];
}

export async function createJourney(journey, client) {
  console.log('[journeyService] createJourney stub', journey);
  return journey;
}
