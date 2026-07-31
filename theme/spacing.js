/**
 * theme/spacing.js — WearCare Spacing Tokens
 *
 * 8-point grid system. Every layout measurement is a multiple of 8.
 * Keeps visual rhythm consistent across every screen.
 *
 * Usage:
 *   import { spacing } from '../theme';
 *   paddingHorizontal: spacing.lg
 */

export const spacing = {
  /** 4px — hairline gaps, icon nudges */
  xs: 4,
  /** 8px — tight internal padding */
  sm: 8,
  /** 16px — standard component padding */
  md: 16,
  /** 24px — section gaps, screen horizontal padding */
  lg: 24,
  /** 32px — generous section separation */
  xl: 32,
  /** 48px — large vertical breathing room */
  xxl: 48,
  /** 64px — hero spacing, splash screen gaps */
  xxxl: 64,
};
