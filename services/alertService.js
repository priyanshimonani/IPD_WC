/**
 * services/alertService.js — Alert Service Interface
 *
 * All methods are stubs designed for future Supabase integration.
 * Future: use Supabase Realtime to push new alerts to the caregiver app.
 */

/**
 * Fetch all alerts for a caregiver's linked seniors.
 * @param {string} caregiverId
 * @param {object} [client]
 * @returns {Promise<Alert[]>}
 */
export async function fetchAlerts(caregiverId, client) {
  // TODO: client.from('alerts').select('*').eq('caregiver_id', caregiverId).order('timestamp', { ascending: false });
  console.log('[alertService] fetchAlerts stub called', caregiverId);
  return [];
}

/**
 * Acknowledge an alert (seen, not yet resolved).
 * @param {string} alertId
 * @param {object} [client]
 */
export async function acknowledgeAlert(alertId, client) {
  // TODO: client.from('alerts').update({ acknowledged: true, acknowledged_at: new Date() }).eq('id', alertId);
  console.log('[alertService] acknowledgeAlert stub called', alertId);
}

/**
 * Resolve an alert completely.
 * @param {string} alertId
 * @param {string} resolvedBy — caregiverId
 * @param {object} [client]
 */
export async function resolveAlert(alertId, resolvedBy, client) {
  // TODO: client.from('alerts').update({ is_resolved: true, resolved_at: new Date(), resolved_by: resolvedBy }).eq('id', alertId);
  console.log('[alertService] resolveAlert stub called', alertId, resolvedBy);
}

/**
 * Dismiss an alert without resolving.
 * @param {string} alertId
 * @param {object} [client]
 */
export async function dismissAlert(alertId, client) {
  // TODO: client.from('alerts').update({ dismissed: true }).eq('id', alertId);
  console.log('[alertService] dismissAlert stub called', alertId);
}

/**
 * Subscribe to real-time alert events.
 * @param {string} seniorId
 * @param {function} onNewAlert — callback receiving new alert
 * @param {object} [client]
 * @returns {function} unsubscribe
 */
export function subscribeToAlerts(seniorId, onNewAlert, client) {
  // TODO: const subscription = client.channel('alerts').on('postgres_changes', ...).subscribe();
  // return () => subscription.unsubscribe();
  console.log('[alertService] subscribeToAlerts stub called', seniorId);
  return () => {};
}
