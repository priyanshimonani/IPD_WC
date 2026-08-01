/**
 * services/medicationService.js — Medication Service Interface
 *
 * All methods are stubs designed for future Supabase integration.
 * When ready, pass a Supabase client as `client` parameter.
 *
 * Future table: `medications` in Supabase
 * RLS: caregivers can CRUD; seniors can only read + update takenToday.
 */

/**
 * Fetch all medications for a senior.
 * @param {string} seniorId
 * @param {object} [client] — future Supabase client
 * @returns {Promise<Medication[]>}
 */
export async function fetchMedications(seniorId, client) {
  // TODO: return client.from('medications').select('*').eq('senior_id', seniorId);
  console.log('[medicationService] fetchMedications stub called', seniorId);
  return [];
}

/**
 * Add a new medication for a senior.
 * @param {Medication} medication
 * @param {object} [client]
 * @returns {Promise<Medication>}
 */
export async function addMedication(medication, client) {
  // TODO: return client.from('medications').insert(medication).select().single();
  console.log('[medicationService] addMedication stub called', medication);
  return medication;
}

/**
 * Update an existing medication.
 * @param {string} id
 * @param {Partial<Medication>} updates
 * @param {object} [client]
 * @returns {Promise<Medication>}
 */
export async function updateMedication(id, updates, client) {
  // TODO: return client.from('medications').update(updates).eq('id', id).select().single();
  console.log('[medicationService] updateMedication stub called', id, updates);
  return { id, ...updates };
}

/**
 * Delete a medication by ID.
 * @param {string} id
 * @param {object} [client]
 */
export async function deleteMedication(id, client) {
  // TODO: return client.from('medications').delete().eq('id', id);
  console.log('[medicationService] deleteMedication stub called', id);
}

/**
 * Pause or resume a medication.
 * @param {string} id
 * @param {'active'|'paused'} status
 * @param {object} [client]
 */
export async function setMedicationStatus(id, status, client) {
  // TODO: return client.from('medications').update({ status }).eq('id', id);
  console.log('[medicationService] setMedicationStatus stub called', id, status);
}

/**
 * Mark a medication dose as taken.
 * Called from the Senior app.
 * @param {string} medicationId
 * @param {string} timeSlot — e.g. '8:00 AM'
 * @param {object} [client]
 */
export async function markDoseTaken(medicationId, timeSlot, client) {
  // TODO: update the takenToday JSONB column in Supabase, then trigger push notification to caregiver.
  console.log('[medicationService] markDoseTaken stub called', medicationId, timeSlot);
}
