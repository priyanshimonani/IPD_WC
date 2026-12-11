/**
 * components/ui/RealMap/index.web.jsx — real map for the web build (iframe).
 * Same props as index.jsx (phone build). See buildMapHtml.js for the options.
 */

import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { buildMapHtml } from './buildMapHtml';

export default function RealMap({ style, accessibilityLabel, ...options }) {
  const html = useMemo(() => buildMapHtml(options), [JSON.stringify(options)]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <View style={[styles.fill, style]} accessibilityLabel={accessibilityLabel}>
      <iframe
        title={accessibilityLabel || 'Map'}
        srcDoc={html}
        style={{ border: 0, width: '100%', height: '100%', display: 'block' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFillObject },
});
