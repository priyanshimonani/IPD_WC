/**
 * theme/index.js — WearCare Theme Barrel Export
 *
 * Single entry point for all design tokens.
 *
 * Usage:
 *   import { colors, spacing, typography, radius, shadows } from '../theme';
 */

export { colors } from './colors';
export {
  typography,
  fontSize,
  lineHeight,
  fontWeight,
  fontFamily,
} from './typography';
export { spacing } from './spacing';
export { radius } from './radius';
export { shadows } from './shadows';
export { animations, FADE_DURATION, SCALE_DURATION, SPRING_CONFIG } from './animations';
export { icons } from './icons';
