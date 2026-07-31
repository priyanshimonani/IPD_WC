/**
 * app/(senior)/navigation.jsx
 *
 * Legacy redirect from /navigation -> /journey (Point 1 rebrand).
 */

import React from 'react';
import { Redirect } from 'expo-router';

export default function LegacyNavigationRedirect() {
  return <Redirect href="/(senior)/journey" />;
}
