/**
 * app/(senior)/destination.jsx
 *
 * Legacy redirect to /destinations.
 */

import React from 'react';
import { Redirect } from 'expo-router';

export default function LegacyDestinationRedirect() {
  return <Redirect href="/(senior)/destinations" />;
}
