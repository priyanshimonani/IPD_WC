/**
 * theme/animations.js — WearCare Animation Constants
 *
 * Lightweight timing values and spring configuration.
 * All animations should be subtle, under 250ms, and purposeful.
 *
 * Usage:
 *   import { FADE_DURATION, SPRING_CONFIG } from '../theme';
 */

/** Standard fade in/out duration (ms) */
export const FADE_DURATION = 200;

/** Scale press feedback duration (ms) */
export const SCALE_DURATION = 150;

/**
 * Spring configuration for selection animations.
 * Slightly bouncy for role cards and toggles.
 */
export const SPRING_CONFIG = {
  damping: 18,
  stiffness: 200,
  mass: 0.8,
};

export const animations = {
  FADE_DURATION,
  SCALE_DURATION,
  SPRING_CONFIG,
};
