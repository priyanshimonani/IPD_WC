/**
 * theme/shadows.js — WearCare Shadow Tokens
 *
 * Soft, healthcare-inspired elevation system.
 * Uses cross-platform approach: shadowColor/offset/opacity/radius for iOS,
 * elevation for Android.
 *
 * Usage:
 *   import { shadows } from '../theme';
 *   style={[styles.card, shadows.md]}
 */

import { Platform } from 'react-native';

const shadowColor = '#1A2B4A';

export const shadows = {
  /** Subtle lift — inputs, small chips */
  sm: Platform.select({
    ios: {
      shadowColor,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
    },
    android: { elevation: 2 },
    default: {},
  }),

  /** Standard card lift — auth cards, role cards */
  md: Platform.select({
    ios: {
      shadowColor,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    android: { elevation: 4 },
    default: {},
  }),

  /** Prominent lift — selected states, modals */
  lg: Platform.select({
    ios: {
      shadowColor,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 20,
    },
    android: { elevation: 8 },
    default: {},
  }),
};
