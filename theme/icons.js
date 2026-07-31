/**
 * theme/icons.js — WearCare Icon Name Mappings
 *
 * Centralized semantic icon registry using Ionicons from @expo/vector-icons.
 * Import icon names from here rather than hardcoding strings across the app.
 *
 * Usage:
 *   import { icons } from '../theme';
 *   <Ionicons name={icons.heart} size={24} />
 */

export const icons = {
  // ── People & Roles ──────────────────────────────────────────
  senior: 'person',
  caretaker: 'shield-checkmark',
  person: 'person',

  // ── Health ──────────────────────────────────────────────────
  heart: 'heart',
  heartOutline: 'heart-outline',
  pulse: 'pulse',
  shield: 'shield-checkmark',
  shieldOutline: 'shield-outline',
  medical: 'medical',
  bandage: 'bandage',

  // ── Auth & Security ─────────────────────────────────────────
  eye: 'eye',
  eyeOff: 'eye-off',
  lock: 'lock-closed',
  lockOutline: 'lock-closed-outline',
  email: 'mail',
  emailOutline: 'mail-outline',
  emailOpen: 'mail-open',
  phone: 'call',

  // ── Navigation ──────────────────────────────────────────────
  chevronLeft: 'chevron-back',
  chevronRight: 'chevron-forward',
  chevronDown: 'chevron-down',
  chevronUp: 'chevron-up',
  close: 'close',
  back: 'arrow-back',

  // ── Feedback ────────────────────────────────────────────────
  check: 'checkmark',
  checkCircle: 'checkmark-circle',
  checkCircleOutline: 'checkmark-circle-outline',
  warning: 'warning',
  alert: 'alert-circle',
  info: 'information-circle',
  infoOutline: 'information-circle-outline',
};
