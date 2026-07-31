/**
 * theme/colors.js — WearCare Color Tokens
 *
 * A calm, trustworthy healthcare palette.
 * Designed to reduce cognitive load and communicate reassurance.
 *
 * Usage:
 *   import { colors } from '../theme';
 */

export const colors = {
  // ── Primary Brand ──────────────────────────────────────────
  /** Calm, professional blue. Primary actions. */
  primaryBlue: '#3B7DD8',
  /** Soft healthcare teal. Secondary actions, success accents. */
  primaryTeal: '#4ABDB5',

  // ── Semantic ───────────────────────────────────────────────
  /** Positive feedback, healthy vitals. */
  success: '#34C991',
  /** Caution states, mild alerts. */
  warning: '#F5A623',
  /** Error states, critical alerts. */
  error: '#E05C5C',

  // ── Backgrounds ────────────────────────────────────────────
  /** App background — off-white, easy on the eyes. */
  background: '#F7F9FC',
  /** Card / surface background — pure white. */
  surface: '#FFFFFF',

  // ── Text ───────────────────────────────────────────────────
  /** Primary text — deep navy, high contrast. */
  textPrimary: '#1A2B4A',
  /** Secondary text — muted slate for subtitles and helpers. */
  textSecondary: '#6B7A99',

  // ── UI Elements ────────────────────────────────────────────
  /** Dividers, borders, separators. */
  divider: '#E8ECF4',
  /** Disabled text and backgrounds. */
  disabled: '#C4CBDA',
  /** Subtle overlay for pressed states and modals. */
  overlay: 'rgba(26, 43, 74, 0.08)',

  // ── Light Tints (for icon backgrounds, chips) ──────────────
  primaryBlueLight: '#EBF2FF',
  primaryTealLight: '#E8F8F7',
  successLight: '#E8FAF2',
  errorLight: '#FDEAEA',
  warningLight: '#FEF4E3',
};
