/**
 * app/(senior)/presets.jsx
 *
 * Legacy redirect to /destinations.
 */

import React from 'react';
import { Redirect } from 'expo-router';

export default function LegacyPresetsRedirect() {
  return <Redirect href="/(senior)/destinations" />;
}
