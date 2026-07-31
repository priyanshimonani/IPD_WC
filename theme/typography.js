/**
 * theme/typography.js — WearCare Typography Scale
 *
 * Designed for senior readability:
 * - Generous font sizes and line heights
 * - High-contrast weight choices
 * - System fonts for maximum rendering fidelity
 *
 * Usage:
 *   import { typography } from '../theme';
 *   style={typography.body}
 */

import { Platform } from 'react-native';

// ── Font Families ─────────────────────────────────────────────
export const fontFamily = {
  regular: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
  medium: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
  semibold: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' }),
  bold: Platform.select({ ios: 'System', android: 'sans-serif-bold', default: 'System' }),
};

// ── Font Sizes ────────────────────────────────────────────────
export const fontSize = {
  heading: 32,
  title: 24,
  subtitle: 18,
  body: 16,
  caption: 13,
  label: 12,
};

// ── Line Heights ──────────────────────────────────────────────
export const lineHeight = {
  heading: 42,
  title: 32,
  subtitle: 26,
  body: 24,
  caption: 18,
  label: 16,
};

// ── Font Weights ──────────────────────────────────────────────
export const fontWeight = {
  heading: '700',
  title: '700',
  subtitle: '600',
  body: '400',
  caption: '400',
  label: '600',
};

// ── Complete Style Objects ─────────────────────────────────────
export const typography = {
  heading: {
    fontSize: fontSize.heading,
    lineHeight: lineHeight.heading,
    fontWeight: fontWeight.heading,
  },
  title: {
    fontSize: fontSize.title,
    lineHeight: lineHeight.title,
    fontWeight: fontWeight.title,
  },
  subtitle: {
    fontSize: fontSize.subtitle,
    lineHeight: lineHeight.subtitle,
    fontWeight: fontWeight.subtitle,
  },
  body: {
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.body,
  },
  caption: {
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    fontWeight: fontWeight.caption,
  },
  label: {
    fontSize: fontSize.label,
    lineHeight: lineHeight.label,
    fontWeight: fontWeight.label,
  },
};
