/**
 * components/index.js — WearCare Shared Components (Barrel Export)
 *
 * Single entry point for all reusable UI, auth, layout, and typography components.
 *
 * Usage:
 *   import { Button, Card, Screen, Heading } from '@/components';
 *   import { Button, Card } from '@/components';
 */

// ── UI Primitives ─────────────────────────────────────────────
export { Button, Input, PasswordInput, Card, LoadingSpinner } from './ui';

// ── Auth Components ───────────────────────────────────────────
export { AuthHeader, AuthCard, RoleCard } from './auth';

// ── Layout Components ─────────────────────────────────────────
export { Screen, SafeContainer, PageContainer } from './layout';

// ── Typography Components ─────────────────────────────────────
export { Heading, Title, Subtitle, Body, Caption, Label } from './typography';

// ── Senior & Caretaker Feature Components ─────────────────────
export * as SeniorComponents from './senior';
export * as CaretakerComponents from './caretaker';
