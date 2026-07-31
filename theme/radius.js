/**
 * theme/radius.js — WearCare Border Radius Tokens
 *
 * Rounded corners throughout the UI communicate
 * friendliness and approachability — important for seniors.
 *
 * Usage:
 *   import { radius } from '../theme';
 *   borderRadius: radius.md
 */

export const radius = {
  /** 8px — subtle rounding for inputs, small chips */
  sm: 8,
  /** 12px — standard cards and buttons */
  md: 12,
  /** 16px — prominent cards, role cards */
  lg: 16,
  /** 24px — modal sheets, large cards */
  xl: 24,
  /** 999px — fully circular (pills, avatars, icon badges) */
  full: 999,
};
